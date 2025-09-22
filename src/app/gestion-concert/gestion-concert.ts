import { Component } from '@angular/core';

@Component({
  selector: 'app-gestion-concert',
  imports: [],
  templateUrl: './gestion-concert.html',
  styleUrl: './gestion-concert.css'
})
export class GestionConcert {
  showQuickActions = false;

  // Méthodes à implémenter selon vos besoins
  onConvoquer() {
    console.log('Fonction Convoquer appelée');
    // Votre logique ici
  }

  onModifierConvocation() {
    console.log('Fonction Modifier Convocation appelée');
    // Votre logique ici
  }

  onAjouterCompteRendu() {
    console.log('Fonction Ajouter Compte Rendu appelée');
    // Votre logique ici
  }
}
