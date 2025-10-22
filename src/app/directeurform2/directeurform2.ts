import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// Importations Angular Material
import { MatDialogRef, MatDialogTitle, MatDialogContent, MatDialogActions, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Direction } from '../models/direction.model';
@Component({
  selector: 'app-directeurform2',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './directeurform2.html',
  styleUrl: './directeurform2.css'
})
export class Directeurform2 {
  directionForm: FormGroup;

   constructor(
    public dialogRef: MatDialogRef<Directeurform2>,
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: Direction | null // 👈 Injection des données
  ) {
    this.directionForm = this.fb.group({
      // Si data existe, on utilise son libellé ; sinon, chaîne vide
      libelleDir: [data ? data.libelleDir : '', Validators.required],
      // L'ID est passé pour savoir quel enregistrement mettre à jour
      idDc: [data ? data.idDc : null] 
    });
  }

  onCancel(): void {
    // Ferme la modale sans retourner de données
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (this.directionForm.valid) {
      // Ferme la modale et retourne l'objet avec le libellé
      this.dialogRef.close(this.directionForm.value);
    }
  }
}


