import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';

import { environment } from '../../environments/environment';
import { Person } from '../models/person.model';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private readonly baseUrl = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  list(): Observable<Person[]> {
    return this.http.get<Person[]>(this.baseUrl);
  }

  getById(id: string): Observable<Person> {
    const url = `${this.baseUrl}${encodeURIComponent(id)}`;

    return this.http.get<Person>(url).pipe(
      catchError(err => {
        if (err && err.status === 404) {
          return this.list().pipe(
            map(people => (people || []).find(p => p && p._id === id) || null),
            switchMap(match => {
              if (match) {
                return of(match);
              }
              return throwError(err);
            })
          );
        }

        return throwError(err);
      })
    );
  }

  update(id: string, payload: Partial<Person>): Observable<Person> {
    return this.http.put<Person>(`${this.baseUrl}${encodeURIComponent(id)}`, payload);
  }

  create(payload: Partial<Person>): Observable<Person> {
    return this.http.post<Person>(this.baseUrl, payload);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}${encodeURIComponent(id)}`);
  }
}
