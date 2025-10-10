import { Component } from '@angular/core';
import { Router} from '@angular/router';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-gestion-concert',
  imports: [],
  templateUrl: './gestion-concert.html',
  styleUrl: './gestion-concert.css'
})
export class GestionConcert {
  showQuickActions = false;
constructor(private router: Router) {}
  // Méthodes à implémenter selon vos besoins
  onConvoquer() {
    this.router.navigate(['/Convocation']); 
  }

  onModifierConvocation() {
      
  }

  onAjouterCompteRendu() {
    console.log('Fonction Ajouter Compte Rendu appelée');
     this.router.navigate(['/CompteRendu']); 
  }
}
