// agentform2.ts
import { Component, Inject, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AgentApiService } from '../agent.sevice.crud'; // Importez le service et l'interface Structure

// Importations Angular Material
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogTitle, MatDialogContent, MatDialogActions } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIcon } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

interface Structure {
  id: string; // Format: "D-1" ou "S-5"
  type: 'direction' | 'service';
  libelle: string;
  displayName: string;
  idDirection?: number;
}
// ⭐ Interface d'Agent mise à jour pour correspondre à GestionAgent
export interface Agent {
    idAg: number; 
    idServ?: number; 
    sexe: string; 
    nomAg: string; 
    prenomAg: string; 
    structure: string; // Libellé de la structure
    fonction: string; // Libellé de la fonction
    region: string; 
    telAg: number; 
    emailAg: string; 
    role: string; 
    // Si 'status' n'existe pas dans l'interface Agent principale, on l'ajoute ici pour la modale
    status: 'Active' | 'Inactive'; 
}

@Component({
    selector: 'app-agent-form-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        // Composants Material
        MatDialogTitle,
        MatDialogContent,
        MatDialogActions,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatIcon
    ],
    templateUrl: './agentform2.html',
    styleUrl: './agentform2.css'
})
export class Agentform2 implements OnInit {
    structures: Structure[] = [];
   agentForm: FormGroup;
  isModification: boolean = false;
  structuresList: any[] = []; // Liste des structures (Direction - Service)
  fonctions: string[] = ['Directeur Général', 'Directeur Technique', 'Chef de service', 'Agent'];
  constructor(
    public dialogRef: MatDialogRef<Agentform2>,
    private fb: FormBuilder,
    private apiService: AgentApiService, // Injecter le service
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: Agent | null
  ) {
    this.isModification = !!data;
    
    // Initialisation du formulaire pour la modification (ou l'ajout)
    this.agentForm = this.fb.group({
      role: [data ? data.role : '', Validators.required],
      structure: [data ? data.structure : '', Validators.required], // Libellé actuel
      fonction: [data ? data.fonction : '', Validators.required],
      // ... ajouter d'autres champs si la modale gère plus de choses
      // idServ: [data && data.idServ ? data.idServ : null] // Optionnel: pour traquer l'ID
    });
  }

  ngOnInit(): void {
    // ⭐ Chargement des structures dès l'ouverture de la modale
    this.apiService.getServiceStructures().subscribe({
      next: (data) => {
        this.structuresList = data;
        
        // ⭐ Sélectionner l'élément correct dans le ComboBox pour la modification
        if (this.isModification && this.data?.structure) {
            // Tente de trouver le libellé complet correspondant au libellé actuel
            const currentStructure = this.structuresList.find(s => 
                s.libelleComplet === this.data!.structure
            );
            if (currentStructure) {
                this.agentForm.get('structure')!.setValue(currentStructure.libelleComplet);
            }
        }
      },
      error: (err) => {
        console.error("Erreur lors du chargement des structures:", err);
      }
    });
  }
    // ⭐ NOUVELLE MÉTHODE: Charger les structures depuis l'API
  loadStructures(): void {
    this.apiService.getServiceStructures().subscribe({
      next: (data: Structure[]) => {
        this.structures = data;
        console.log('✅ Structures chargées:', this.structures);
      },
      error: (error: any) => {
        console.error('❌ Erreur lors du chargement des structures:', error);
        this.snackBar.open('Erreur lors du chargement des structures', 'Fermer', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      }
    });
  }

  onSubmit(): void {
    if (this.agentForm.valid) {
      const selectedLibelle = this.agentForm.value.structure;
      const selectedStructure = this.structuresList.find(s => s.libelleComplet === selectedLibelle);

      if (this.isModification) {
        // Pour la modification, renvoyer les données et les IDs nécessaires (surtout le libellé complet)
        this.dialogRef.close({
          ...this.agentForm.value,
          idServ: selectedStructure ? selectedStructure.idServ : null // Si vous décidez de mettre à jour l'idServ
        });
      } else {
        // Pour l'ajout (la logique est similaire)
        this.dialogRef.close(this.agentForm.value);
      }
    }
    this.loadStructures();
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}