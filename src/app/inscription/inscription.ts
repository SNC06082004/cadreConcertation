import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';

// Import des modules Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

/**
 * Validateur personnalisé pour vérifier que deux champs sont identiques.
 */
export const passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const password = control.get('password');
  const confirmPassword = control.get('confirmPassword');

  // Ne rien retourner si les champs n'existent pas ou si un seul des deux a une erreur de validation
  if (!password || !confirmPassword || password.errors && !password.errors['required']) {
    return null;
  }
  
  // Mettre l'erreur sur le champ de confirmation si les valeurs sont différentes
  if (password.value !== confirmPassword.value) {
    confirmPassword.setErrors({ passwordMismatch: true });
    return { passwordMismatch: true };
  } else {
    confirmPassword.setErrors(null);
    return null;
  }
};
@Component({
  selector: 'app-inscription',
    imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatTooltipModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css'
})

export class Inscription implements OnInit, OnDestroy {
  inscriptionForm!: FormGroup;
  hidePassword = true;
  hideConfirmPassword = true;
  isLoading = false;

  passwordStrength = 0;
  passwordStrengthColor: 'warn' | 'accent' | 'primary' = 'warn';
  
  private passwordSubscription!: Subscription;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // Regex pour un mot de passe fort :
    // Au moins 8 caractères, une majuscule, une minuscule, un chiffre, et un caractère spécial
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    this.inscriptionForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      identifiant: ['', [Validators.required, Validators.minLength(4)]],
      email: ['', [Validators.required, Validators.email]],
      tel: ['', [Validators.required, Validators.pattern('^[0-9]{8,12}$')]], // Simple validation pour 8 à 12 chiffres
      password: ['', [Validators.required, Validators.pattern(strongPasswordRegex)]],
      confirmPassword: ['', Validators.required],
    }, { validators: passwordMatchValidator }); // Appliquer le validateur personnalisé au groupe

    // S'abonner aux changements du champ mot de passe pour mettre à jour la barre de force
    const passwordControl = this.inscriptionForm.get('password');
    if (passwordControl) {
      this.passwordSubscription = passwordControl.valueChanges.subscribe(value => {
        this.updatePasswordStrength(value);
      });
    }
  }
  
  ngOnDestroy(): void {
    if (this.passwordSubscription) {
      this.passwordSubscription.unsubscribe();
    }
  }

  // Méthode pour calculer la force du mot de passe
  updatePasswordStrength(password: string): void {
    let score = 0;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;
    if (password.length >= 8) score++;
    
    this.passwordStrength = (score / 5) * 100;

    if (this.passwordStrength < 50) {
      this.passwordStrengthColor = 'warn'; // Rouge
    } else if (this.passwordStrength < 80) {
      this.passwordStrengthColor = 'accent'; // Jaune/Orange
    } else {
      this.passwordStrengthColor = 'primary'; // Vert/Bleu
    }
  }

  // Getters pour un accès facile dans le template
  get f() { return this.inscriptionForm.controls; }

  onSubmit(): void {
    if (this.inscriptionForm.invalid) {
      this.inscriptionForm.markAllAsTouched();
      return;
    }
    
    this.isLoading = true;
    const formData = this.inscriptionForm.value;
    // IMPORTANT: Ne jamais logger les mots de passe en production
    console.log("Formulaire soumis et valide !", {
      nom: formData.nom,
      prenom: formData.prenom,
      identifiant: formData.identifiant,
      email: formData.email,
      tel: formData.tel
    });

    setTimeout(() => {
      this.isLoading = false;
      // Logique d'appel API ici
    }, 2000);
  }
}