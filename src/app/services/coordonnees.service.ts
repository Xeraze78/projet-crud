import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Coordonnees } from '../models/coordonnees.model';

@Injectable({
  providedIn: 'root',
})
export class CoordonneesService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/coordonnees';

  getAll(): Observable<Coordonnees[]> {
    return this.http.get<Coordonnees[]>(this.apiUrl);
  }

  getById(id: number): Observable<Coordonnees> {
    return this.http.get<Coordonnees>(`${this.apiUrl}/${id}`);
  }

  create(coordonnees: Coordonnees): Observable<Coordonnees> {
    return this.http.post<Coordonnees>(this.apiUrl, coordonnees);
  }

  update(id: number, coordonnees: Coordonnees): Observable<Coordonnees> {
    return this.http.put<Coordonnees>(`${this.apiUrl}/${id}`, coordonnees);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
