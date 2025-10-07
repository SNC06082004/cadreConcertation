import { Component, OnInit, ViewChild } from '@angular/core';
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


 // --- Interface de l'Agent ---
export interface Agent {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Agent'; // Exemple de rôle
  status: 'Active' | 'Inactive';
}

// Données de simulation (à remplacer par votre appel API)
const AGENT_DATA: Agent[] = [
  { id: 1, firstName: 'Jean', lastName: 'Dupont', email: 'jean.dupont@example.com', role: 'Admin', status: 'Active' },
  { id: 2, firstName: 'Marie', lastName: 'Curie', email: 'marie.curie@example.com', role: 'Manager', status: 'Active' },
  { id: 3, firstName: 'Pierre', lastName: 'Martin', email: 'pierre.martin@example.com', role: 'Agent', status: 'Inactive' },
  { id: 4, firstName: 'Sophie', lastName: 'Lefevre', email: 'sophie.lefevre@example.com', role: 'Agent', status: 'Active' },
  // ... plus d'agents
];

@Component({
  selector: 'app-gestion-agent',
  imports: [CommonModule,MatIconModule,MatButtonModule,MatSelectModule,ReactiveFormsModule,MatSortModule,MatFormFieldModule,
            MatInputModule,MatPaginatorModule,MatTableModule
  ],
  templateUrl: './gestion-agent.html',
  styleUrl: './gestion-agent.css'
})
export class GestionAgent implements OnInit{
 // Colonnes à afficher dans le tableau Mat-Table
  displayedColumns: string[] = ['id', 'firstName', 'lastName', 'email', 'role', 'status', 'actions'];

  // Source de données pour le tableau, compatible avec MatTable
  dataSource = new MatTableDataSource(AGENT_DATA);

  // Pour la pagination et le tri
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private dialog: MatDialog) { } // MatDialog pour les fenêtres modales

  ngOnInit() {
    // Initialisation, pour l'instant on utilise les données de simulation
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  // --- Fonctionnalités du tableau ---

  // RECHERCHER un agent (filtre global)
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  // OUVRIR LA MODALE (Création/Modification)
  openAgentDialog(agent?: Agent) {
    // Dans un cas réel, vous passeriez l'Agent au composant de la modale
    // et utiliseriez 'afterClosed()' pour mettre à jour la liste.
    const dialogRef = this.dialog.open(Agentform2, {
      width: '400px',
      data: agent ? { ...agent } : null // Passer une copie pour ne pas modifier l'objet original
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Action sur agent :', result);
        // Logique de mise à jour de la liste ou d'appel API
        this.refreshAgentList();
      }
    });
  }

  // SUPPRIMER un agent
  deleteAgent(agent: Agent) {
    if (confirm(`Êtes-vous sûr de vouloir supprimer l'agent ${agent.firstName} ${agent.lastName} ?`)) {
      console.log('Suppression de l\'agent :', agent.id);
      // Logique d'appel API pour la suppression
      this.refreshAgentList();
    }
  }
  
  // Attribuer/MODIFIER un rôle (Ouverture de la même modale pour modifier)
  editRole(agent: Agent) {
    this.openAgentDialog(agent);
  }

  // MODIFIER un agent (Ouverture de la même modale pour modifier)
  editAgent(agent: Agent) {
    this.openAgentDialog(agent);
  }

  // SIMULER le rafraîchissement des données
  refreshAgentList() {
    // Dans un cas réel, cela déclencherait un appel API pour obtenir la liste mise à jour.
    console.log("Rafraîchissement de la liste des agents...");
    // Pour cet exemple, une simple réaffectation (sans effet réel sur AGENT_DATA)
    this.dataSource = new MatTableDataSource(AGENT_DATA); 
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}






