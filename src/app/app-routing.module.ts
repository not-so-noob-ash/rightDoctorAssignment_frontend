import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PeopleListComponent } from './people/people-list.component';
import { PersonCreateComponent } from './people/person-create.component';
import { PersonDeleteComponent } from './people/person-delete.component';
import { PersonEditComponent } from './people/person-edit.component';

const routes: Routes = [
  { path: '', redirectTo: 'people', pathMatch: 'full' },
  { path: 'people', component: PeopleListComponent },
  { path: 'people/new', component: PersonCreateComponent },
  { path: 'people/:id/edit', component: PersonEditComponent },
  { path: 'people/:id/delete', component: PersonDeleteComponent },
  { path: '**', redirectTo: 'people' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
