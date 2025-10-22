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
import { MatSelectModule } from '@angular/material/select';
import { Router, RouterLink } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AgentApiService } from '../agent.sevice.crud';  // ⭐ Import corrigé

/**
 * Interface pour les structures (Direction/Service)
 */
interface Structure {
  id: string; // Format: "D-1" ou "S-5"
  type: 'direction' | 'service';
  libelle: string;
  displayName: string;
  idDirection?: number;
}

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
    MatProgressSpinnerModule,
    MatSelectModule,
    MatSnackBarModule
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
  
  // ⭐ AJOUT: Propriété pour stocker les structures
  structures: Structure[] = [];
  
  private passwordSubscription!: Subscription;

  constructor(
    private fb: FormBuilder,
    private apiService: AgentApiService, // ⭐ Nom corrigé
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.inscriptionForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      sexe: ['', Validators.required],
      region: ['Centre', Validators.required], // Valeur par défaut "Centre"
      email: ['', [Validators.required, Validators.email]],
      tel: ['', [Validators.required, Validators.pattern('^[0-9]{8,12}$')]],
      fonction: ['', Validators.required],
      structure: ['', Validators.required], // ⭐ Contiendra l'ID de la structure
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    }, { validators: passwordMatchValidator });

    // ⭐ Charger les structures pour le ComboBox
    this.loadStructures();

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

  updatePasswordStrength(password: string): void {
    let score = 0;
    
    // Critères simplifiés
    if (password.length >= 6) score += 2; // Longueur minimale
    if (password.length >= 8) score++; // Bonne longueur
    if (/[a-z]/.test(password)) score++; // Minuscule
    if (/[A-Z]/.test(password)) score++; // Majuscule
    if (/[0-9]/.test(password)) score++; // Chiffre
    
    this.passwordStrength = (score / 6) * 100;

    if (this.passwordStrength < 50) {
      this.passwordStrengthColor = 'warn';
    } else if (this.passwordStrength < 75) {
      this.passwordStrengthColor = 'accent';
    } else {
      this.passwordStrengthColor = 'primary';
    }
  }
  
  get f() { return this.inscriptionForm.controls; }

  // ⭐ Filtrer uniquement les Directions
  getDirections(): Structure[] {
    return this.structures.filter(s => s.type === 'direction');
  }

  // ⭐ Filtrer uniquement les Services
  getServices(): Structure[] {
    return this.structures.filter(s => s.type === 'service');
  }

  onSubmit(): void {
    if (this.inscriptionForm.invalid) {
      this.inscriptionForm.markAllAsTouched();
      return;
    }
    
    this.isLoading = true;
    const formData = this.inscriptionForm.value;

    // Préparer les données pour l'API
    const inscriptionData = {
      nom: formData.nom,
      prenom: formData.prenom,
      sexe: formData.sexe,
      region: formData.region,
      email: formData.email,
      tel: formData.tel,
      fonction: formData.fonction,
      structure: formData.structure, // ⭐ Envoie l'ID de la structure
      password: formData.password
    };

    // Appel à l'API
    this.apiService.inscrireAgent(inscriptionData).subscribe({
      next: (response: { success: any; }) => {
        this.isLoading = false;
        if (response.success) {
          // Afficher un message de succès
          this.snackBar.open('Inscription réussie ! Vous pouvez maintenant vous connecter.', 'Fermer', {
            duration: 5000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
            panelClass: ['success-snackbar']
          });

          // Réinitialiser le formulaire
          this.inscriptionForm.reset();
          // Remettre la valeur par défaut de la région
          this.inscriptionForm.patchValue({ region: 'Centre' });

          // Rediriger vers la page de connexion après 2 secondes
          setTimeout(() => {
            this.router.navigate(['/Connexion']);
          }, 2000);
        }
      },
      error: (error: { error: { message: string; }; }) => {
        this.isLoading = false;
        console.error('Erreur lors de l\'inscription:', error);
        
        // Afficher un message d'erreur
        const errorMessage = error.error?.message || 'Une erreur est survenue lors de l\'inscription';
        this.snackBar.open(errorMessage, 'Fermer', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
          panelClass: ['error-snackbar']
        });
      }
    });
  }
}