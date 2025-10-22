import { Component, Inject, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MatDialogTitle, MatDialogContent, MatDialogActions, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { AccesService } from '../acces-service'; // Assurez-vous du chemin
import { Direction } from '../models/direction.model'; // Assurez-vous du chemin
import { Service } from '../models/service.model';


@Component({
  selector: 'app-serviceform2',
  imports: [
    CommonModule, ReactiveFormsModule, MatDialogTitle, MatDialogContent, MatDialogActions,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule // 👈 MatSelectModule
  ],
  templateUrl: './serviceform2.html',
  styleUrl: './serviceform2.css'
})
export class Serviceform2 {
  serviceForm: FormGroup;
  directions: Direction[] = []; // Liste des directions pour le combobox
  private apiService = inject(AccesService);

constructor(
    public dialogRef: MatDialogRef<Serviceform2>,
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: Service | null // 👈 Injection des données Service
  ) {
    this.serviceForm = this.fb.group({
      libelleServ: [data ? data.libelleServ : '', Validators.required],
      idDc: [data ? data.idDc : '', Validators.required],
      // L'ID du service est nécessaire pour la modification
      idServ: [data ? data.idServ : null] 
    });
  }
  
  ngOnInit() {
    this.loadDirections();
  }

  loadDirections() {
    // 1. Appeler le service pour récupérer les directions
    this.apiService.getDirections().subscribe({
      next: (data) => {
        this.directions = data;
      },
      error: (err) => {
        console.error("Erreur de chargement des directions:", err);
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (this.serviceForm.valid) {
      // 2. Retourne l'objet { libelleServ: '...', idDc: N }
      this.dialogRef.close(this.serviceForm.value);
    }
  }
}


