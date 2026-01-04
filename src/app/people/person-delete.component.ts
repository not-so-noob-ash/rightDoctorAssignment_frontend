import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Person } from '../models/person.model';
import { PersonService } from '../services/person.service';

@Component({
  selector: 'app-person-delete',
  templateUrl: './person-delete.component.html',
  styleUrls: ['./person-delete.component.css']
})
export class PersonDeleteComponent implements OnInit {
  id = '';
  person: Person | null = null;
  loading = false;
  deleting = false;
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
        this.loading = false;
      },
      err => {
        this.person = { _id: this.id } as Person;
        this.error = (err && err.message) ? err.message : 'Failed to load person details. You can still delete by _id.';
        this.loading = false;
      }
    );
  }

  confirmDelete(): void {
    this.deleting = true;
    this.error = null;

    this.personService.delete(this.id).subscribe(
      () => {
        this.deleting = false;
        this.router.navigate(['/people']);
      },
      err => {
        this.error = (err && err.message) ? err.message : 'Failed to delete person.';
        this.deleting = false;
      }
    );
  }

  cancel(): void {
    this.router.navigate(['/people']);
  }

  displaySummary(person: Person): string {
    const keys = Object.keys(person || {}).filter(k => k !== '_id').slice(0, 3);
    const parts = keys.map(k => `${k}: ${this.stringify((person as any)[k])}`);
    return parts.join(' | ');
  }

  private stringify(value: any): string {
    if (value === null || value === undefined) {
      return '';
    }
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      return String(value);
    }
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
}
