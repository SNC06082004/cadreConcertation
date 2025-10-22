import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CadreConcertation {
  idCa?: number;
  type: string;
  numero: number;
  dateConcertation: Date;
  session: string;
  estExtraordinaire: boolean;
  heureD?: string;
  heureF?: string;
}

export interface JourFerie {
  id?: number;
  jour: number;
  mois: number;
  nom: string;
  raison: string;
}

@Injectable({
  providedIn: 'root'
})
export class CalendarStockService {
  private apiUrl = 'http://localhost:3000/api/calendrier';

  constructor(private http: HttpClient) {}

  // ===== CADRES DE CONCERTATION =====
  getCadres(annee: number): Observable<CadreConcertation[]> {
    return this.http.get<CadreConcertation[]>(`${this.apiUrl}/cadres/${annee}`);
  }

  creerCadre(cadre: Partial<CadreConcertation>): Observable<CadreConcertation> {
    return this.http.post<CadreConcertation>(`${this.apiUrl}/cadres`, cadre);
  }

  modifierCadre(id: number, cadre: Partial<CadreConcertation>): Observable<CadreConcertation> {
    return this.http.put<CadreConcertation>(`${this.apiUrl}/cadres/${id}`, cadre);
  }

  supprimerCadre(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/cadres/${id}`);
  }

  initialiserCadres(annee: number): Observable<CadreConcertation[]> {
    return this.http.post<CadreConcertation[]>(`${this.apiUrl}/cadres/initialiser/${annee}`, {});
  }

  // ===== JOURS FÉRIÉS =====
  getJoursFeries(): Observable<JourFerie[]> {
    return this.http.get<JourFerie[]>(`${this.apiUrl}/jours-feries`);
  }
}