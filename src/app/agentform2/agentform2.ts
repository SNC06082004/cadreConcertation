import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// Importations Angular Material
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogTitle, MatDialogContent, MatDialogActions } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { GestionAgent } from '../gestion-agent/gestion-agent';
import { MatIcon } from '@angular/material/icon';

// Interface d'Agent (Pour maintenir la cohérence, vous pouvez l'importer depuis un fichier d'interfaces si nécessaire)
interface Agent {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Agent';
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
export class Agentform2 {
agentForm: FormGroup;

  constructor(
    // Référence de la modale pour la fermer
    public dialogRef: MatDialogRef<GestionAgent>,
    // Données injectées (l'objet agent pour modification, ou null pour ajout)
    @Inject(MAT_DIALOG_DATA) public data: Agent | null, 
    private fb: FormBuilder
  ) {
    this.agentForm = this.fb.group({
      // L'ID est souvent nécessaire pour l'API de mise à jour, mais caché
      id: [data ? data.id : null], 
      firstName: [data ? data.firstName : '', Validators.required],
      lastName: [data ? data.lastName : '', Validators.required],
      email: [data ? data.email : '', [Validators.required, Validators.email]],
      // Le rôle peut être modifié via cette modale
      role: [data ? data.role : 'Agent', Validators.required], 
      // Le statut est inclus ici pour la modification
      status: [data ? data.status : 'Active', Validators.required],
    });
  }

  onCancel(): void {
    // Ferme la modale sans retourner de données (action annulée)
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (this.agentForm.valid) {
      // Ferme la modale et retourne l'objet agent complété/modifié.
      // Le composant parent devra gérer l'appel API (POST ou PUT).
      this.dialogRef.close(this.agentForm.value);
    }
  }
}
