import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Direction } from './models/direction.model';
import { Service } from './models/service.model';


// src/app/services/gestion-api.service.ts

@Injectable({
  providedIn: 'root'
})

export class AccesService {
  

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/gestion'

  // -- Directions --

  getDirections(): Observable<Direction[]> {
    return this.http.get<Direction[]>(`${this.apiUrl}/directions`);
  }

  addDirection(direction: Omit<Direction, 'id'>): Observable<Direction> {
    return this.http.post<Direction>(`${this.apiUrl}/directions`, direction);
  }

  deleteDirection(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/directions/${id}`);
  }

  // -- Services --

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/services`);
  }

  addService(service: Omit<Service, 'id'>): Observable<Service> {
    // Note : le backend doit gérer la liaison Direction
    return this.http.post<Service>(`${this.apiUrl}/services`, service);
  }

  deleteService(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/services/${id}`);
  }
}