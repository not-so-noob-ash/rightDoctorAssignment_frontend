import { Component, OnInit } from '@angular/core';

import { Person } from '../models/person.model';
import { PersonService } from '../services/person.service';

@Component({
  selector: 'app-people-list',
  templateUrl: './people-list.component.html',
  styleUrls: ['./people-list.component.css']
})
export class PeopleListComponent implements OnInit {
  people: Person[] = [];
  loading = false;
  error: string | null = null;

  constructor(private personService: PersonService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = null;

    this.personService.list().subscribe(
      people => {
        this.people = people || [];
        this.loading = false;
      },
      err => {
        this.error = (err && err.message) ? err.message : 'Failed to load people.';
        this.loading = false;
      }
    );
  }

  displaySummary(person: Person): string {
    const keys = Object.keys(person || {}).filter(k => k !== '_id').slice(0, 3);
    const parts = keys.map(k => {
      const v = (person as any)[k];
      return `${k}: ${this.stringify(v)}`;
    });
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
