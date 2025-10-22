import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Direction } from './models/direction.model'; // Assurez-vous du chemin
@Injectable({
  providedIn: 'root'
})
export class DirecteurService {
  private baseUrl = 'http://localhost:3000/api/gestion/directions'; // Base de l'URL pour les directions
  private http = inject(HttpClient);

    
    // Récupérer toutes les directions (GET /api/gestion/directions)
    getDirections(): Observable<Direction[]> {
        return this.http.get<Direction[]>(this.baseUrl);
    }
    
    // ⭐ NOUVEAU: Ajouter une direction (POST /api/gestion/directions)
    addDirection(direction: { libelleDir: string }): Observable<Direction> {
        return this.http.post<Direction>(this.baseUrl, direction);
    }

    // Supprimer une direction (DELETE /api/gestion/directions/:idDc)
    deleteDirection(id: number): Observable<any> {
        return this.http.delete(`${this.baseUrl}/${id}`);
    }
}
