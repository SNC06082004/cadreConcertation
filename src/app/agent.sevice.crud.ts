// src/app/services/agent-api.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Agent } from './models/Agent.model'; 

// ... (interface Structure)

@Injectable({
    providedIn: 'root'
})
export class AgentApiService {
    private apiUrl = 'http://localhost:3000/api/agents'; 
    private http = inject(HttpClient);

    // ⭐ NOUVEAU: Route pour l'inscription
    inscrireAgent(agentData: any): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/inscription`, agentData);
    }

    // Récupérer la liste complète des agents
    getAgents(): Observable<Agent[]> {
        return this.http.get<Agent[]>(`${this.apiUrl}/gestion`); 
    }

    // ⭐ MODIFIÉ: Correction de l'URL
    getServiceStructures(): Observable<any[]> {
        // L'URL doit pointer vers /api/agents/all-structures
        const structuresUrl = `${this.apiUrl}/all-structures`;
        return this.http.get<any[]>(structuresUrl); 
    }

    // Modifier l'Agent (PUT)
    updateAgent(idAg: number, updateData: any): Observable<Agent> {
        return this.http.put<Agent>(`${this.apiUrl}/gestion/${idAg}`, updateData);
    }

    // Supprimer l'Agent (DELETE)
    deleteAgent(idAg: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/gestion/${idAg}`);
    }
}