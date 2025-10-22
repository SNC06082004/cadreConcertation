import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Direction } from './models/direction.model';
import { Service, ServiceCreationData } from './models/service.model';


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

    // ⭐ NOUVEAU: Modifier une direction (PUT /api/gestion/directions/:idDc)
  updateDirection(id: number, libelleDir: string): Observable<Direction> {
    return this.http.put<Direction>(`${this.apiUrl}/directions/${id}`, { libelleDir });
}
  // -- Services --

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.apiUrl}/services`);
  }

addService(service: ServiceCreationData): Observable<Service> {
  // Le type ServiceCreationData correspond exactement à { libelleServ: string, idDc: number }
  return this.http.post<Service>(`${this.apiUrl}/services`, service);
}

  deleteService(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/services/${id}`);
  }
  // ⭐ NOUVEAU: Récupérer toutes les directions
    // Nous utilisons une route existante (ou supposée) si vous l'avez mise en place
    getDirections2(): Observable<Direction[]> {
        return this.http.get<Direction[]>(`${this.apiUrl}/directions`);
    }

// ⭐ NOUVEAU: Modifier un service (PUT /api/gestion/services/:idServ)
   updateService(id: number, serviceData: { libelleServ: string, idDc: number }): Observable<Service> {
    return this.http.put<Service>(`${this.apiUrl}/services/${id}`, serviceData);
}
}