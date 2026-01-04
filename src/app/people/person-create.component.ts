import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PersonService } from '../services/person.service';

@Component({
  selector: 'app-person-create',
  templateUrl: './person-create.component.html',
  styleUrls: ['./person-create.component.css']
})
export class PersonCreateComponent {
  saving = false;
  error: string | null = null;

  // Simple object to hold the specific fields required
  person = {
    name: '',
    age: null,
    gender: '',
    mobile: ''
  };

  constructor(
    private router: Router,
    private personService: PersonService
  ) {}

  save(): void {
    this.saving = true;
    this.error = null;

    // Send the person object directly to the service
    this.personService.create(this.person).subscribe(
      () => {
        this.saving = false;
        this.router.navigate(['/people']);
      },
      err => {
        this.error = (err && err.message) ? err.message : 'Failed to create person.';
        this.saving = false;
      }
    );
  }

  cancel(): void {
    this.router.navigate(['/people']);
  }
}