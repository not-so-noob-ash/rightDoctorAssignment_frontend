import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Person } from '../models/person.model';
import { PersonService } from '../services/person.service';

@Component({
  selector: 'app-person-edit',
  templateUrl: './person-edit.component.html',
  styleUrls: ['./person-edit.component.css']
})
export class PersonEditComponent implements OnInit {
  id = '';
  person: Person | null = null;
  formModel: any = {};
  editableKeys: string[] = [];
  loading = false;
  saving = false;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private personService: PersonService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = null;

    this.personService.getById(this.id).subscribe(
      person => {
        this.person = person;
        this.formModel = { ...(person as any) };
        this.editableKeys = Object.keys(this.formModel).filter(k => k !== '_id');
        this.loading = false;
      },
      err => {
        this.error = (err && err.message) ? err.message : 'Failed to load person.';
        this.loading = false;
      }
    );
  }

  save(): void {
    if (!this.person) {
      return;
    }

    this.saving = true;
    this.error = null;

    const payload: any = {};
    for (const key of this.editableKeys) {
      payload[key] = this.coerceValue(this.formModel[key]);
    }

    this.personService.update(this.id, payload).subscribe(
      () => {
        this.saving = false;
        this.router.navigate(['/people']);
      },
      err => {
        this.error = (err && err.message) ? err.message : 'Failed to save person.';
        this.saving = false;
      }
    );
  }

  cancel(): void {
    this.router.navigate(['/people']);
  }

  private coerceValue(value: any): any {
    if (typeof value !== 'string') {
      return value;
    }

    const trimmed = value.trim();
    if (trimmed.length === 0) {
      return value;
    }

    if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
      try {
        return JSON.parse(trimmed);
      } catch {
        return value;
      }
    }

    return value;
  }
}
