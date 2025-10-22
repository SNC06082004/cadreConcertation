import { Component, OnInit, ViewChild, inject, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Agentform2 } from '../agentform2/agentform2';
import { AgentApiService } from '../agent.sevice.crud'; // Assurez-vous d'avoir ce service

// ⭐ --- NOUVELLE INTERFACE DE L'AGENT ---
export interface Agent {
  idAg: number;         // ID de l'Agent
  idServ?: number;      // Service n° (Clé étrangère optionnelle si non affiché)
  sexe: string;         // Genre
  nomAg: string;        // Nom
  prenomAg: string;     // Prénom
  structure: string;    // Structure
  fonction: string;     // Fonction
  region: string;       // Région
  telAg: number;        // Contact
  emailAg: string;      // Email
  role: string;         // Rôle
}

@Component({
  selector: 'app-gestion-agent',
  imports: [
    CommonModule, MatIconModule, MatButtonModule, MatSelectModule, ReactiveFormsModule, 
    MatSortModule, MatFormFieldModule, MatInputModule, MatPaginatorModule, MatTableModule
  ],
  templateUrl: './gestion-agent.html',
  styleUrl: './gestion-agent.css'
})
export class GestionAgent implements OnInit, AfterViewInit {
  
  // ⭐ COLONNES MISES À JOUR pour correspondre aux options demandées
  displayedColumns: string[] = [
     'sexe', 'nomPrenom', 'structure', 'fonction', 
    'region', 'telAg', 'emailAg', 'role', 'actions'
  ];

  dataSource = new MatTableDataSource<Agent>();
  
  private dialog = inject(MatDialog);
  private apiService = inject(AgentApiService); // Injection du service API
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.loadAgents();
  }

  ngAfterViewInit() {
    // Les paginator et sort sont appliqués après le chargement des données
  }
  
  // LOGIQUE DE CHARGEMENT
  loadAgents() {
    this.apiService.getAgents().subscribe({
      next: (data) => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        
        // Custom Filter pour permettre la recherche sur 'Nom Prénom'
        this.dataSource.filterPredicate = (data: Agent, filter: string) => {
          const dataStr = 
            `${data.idServ} ${data.sexe} ${data.nomAg} ${data.prenomAg} ${data.structure} 
             ${data.fonction} ${data.region} ${data.telAg} ${data.emailAg} ${data.role}`.toLowerCase();
          return dataStr.includes(filter);
        };
      },
      error: (err) => {
        console.error("Erreur de chargement des agents:", err);
      }
    });
  }

  // RECHERCHER un agent (filtre global)
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

openAgentDialog(agent?: Agent) {
    // ⭐ Les données passées incluent désormais structure et fonction
    const dialogRef = this.dialog.open(Agentform2, {
        width: '400px',
        data: agent ? { 
            ...agent,
            // Ajoutez un champ 'status' par défaut ou selon votre modèle de données réel
            status: 'Active' // Exemple, adaptez à votre logique
        } : null
    });

    dialogRef.afterClosed().subscribe(result => {
        if (result && agent) {
            // ⭐ LOGIQUE DE MODIFICATION COMPLÈTE
            // 'result' contient { idAg, role, status, structure, fonction }
            
            const updateData = {
                role: result.role,
                structure: result.structure,
                fonction: result.fonction,
                // Si vous voulez mettre à jour le statut, assurez-vous que votre API le supporte
                status: result.status 
            };
            
            this.apiService.updateAgent(agent.idAg, updateData).subscribe({ // Modification ici
                next: () => this.loadAgents(),
                error: (err) => console.error("Échec de la mise à jour de l'agent:", err)
            });
        } else if (result) {
            // Logique d'ajout (si votre modale permet l'ajout)
            // L'ajout nécessiterait tous les champs: nomAg, prenomAg, sexe, etc.
            this.loadAgents();
        }
    });
  }

  // SUPPRIMER un agent
  deleteAgent(agent: Agent) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'agent ${agent.prenomAg} ${agent.nomAg} ?`)) {
      this.apiService.deleteAgent(agent.idAg).subscribe({
        next: () => this.loadAgents(),
        error: (err) => console.error("Échec de la suppression:", err)
      });
    }
  }
  
  // Attribuer/MODIFIER un rôle (Ouverture de la même modale)
  editRole(agent: Agent) {
    this.openAgentDialog(agent);
  }

  // Redirige la modification vers la modification du rôle uniquement
  editAgent(agent: Agent) {
    this.editRole(agent);
  }
}