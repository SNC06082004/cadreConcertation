import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface InscriptionData {
  nom: string;
  prenom: string;
  identifiant: string;
  email: string;
  tel: string;
  password: string;
  role?: string;
  sexe?: string;
  region?: string;
  structure?: string;
  fonction?: string;
}

export interface InscriptionResponse {
  success: boolean;
  message: string;
  agent?: {
    idAg: number;
    nomAg: string;
    prenomAg: string;
    emailAg: string;
    telAg: string;
    role: string;
  };
  error?: string;
}

@Injectable({
  providedIn: 'root'
  
})
export class Api {
  private apiUrl = 'http://localhost:3000/api'; // URL de votre backend Express

  constructor(private http: HttpClient) {}

  // // Exemple de requête GET
  // getData(): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/data`);
  // }

  // // Exemple de requête POST
  // postData(data: any): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/data`, data);
  // }
    // Méthode d'inscription d'un agent
  inscrireAgent(data: InscriptionData): Observable<InscriptionResponse> {
    return this.http.post<InscriptionResponse>(`${this.apiUrl}/agents/inscription`, data);
  }
}
