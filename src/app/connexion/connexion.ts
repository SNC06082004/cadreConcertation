import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink} from '@angular/router';
@Component({
  selector: 'app-connexion',
    imports: [
    CommonModule,
    ReactiveFormsModule, // Essentiel pour les Reactive Forms
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    RouterLink
  ],
  standalone:true,
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {
  loginForm: FormGroup;
  hidePassword = true; // Pour gérer la visibilité du mot de passe
  isLoading = false;   // Pour afficher le spinner de chargement

  constructor(private fb: FormBuilder) {
    this.loginForm = this.fb.group({
      // L'identifiant peut être un email, donc on vérifie le format
      identifier: ['', [Validators.required, Validators.email]],
      // Le mot de passe est simplement requis
      password: ['', Validators.required]
    });
  }

  // Getter pratique pour accéder facilement aux contrôles du formulaire dans le template
  get f() { return this.loginForm.controls; }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      // Marquer tous les champs comme "touchés" pour afficher les erreurs
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    console.log("Données envoyées :", this.loginForm.value);

    // Simuler un appel API
    setTimeout(() => {
      this.isLoading = false;
      // Ici, vous mettriez votre logique de connexion (appel HTTP, etc.)
      // En cas de succès -> redirection
      // En cas d'erreur -> afficher un message
    }, 2000);
  }

  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }
}