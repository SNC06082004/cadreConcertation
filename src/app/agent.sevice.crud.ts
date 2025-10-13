// src/app/services/agent-api.service.ts (Exemple pour la logique)
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Agent } from './models/Agent.model'; 

@Injectable({
  providedIn: 'root'
})
export class AgentApiService {
  private apiUrl = 'http://localhost:3000/api/agents'; 
  private http = inject(HttpClient);

  // Récupérer la liste complète des agents
  getAgents(): Observable<Agent[]> {
    // Appel à la route de gestion
    return this.http.get<Agent[]>(`${this.apiUrl}/gestion`); 
  }

  // Modifier le Rôle (PUT)
  updateAgentRole(idAg: number, role: string): Observable<Agent> {
    return this.http.put<Agent>(`${this.apiUrl}/gestion/${idAg}`, { role });
  }

  // Supprimer l'Agent (DELETE)
  deleteAgent(idAg: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/gestion/${idAg}`);
  }
  
  // L'ajout (POST) est géré par la modale, si la route existe dans votre 'routeAjouteAgent.js'
}