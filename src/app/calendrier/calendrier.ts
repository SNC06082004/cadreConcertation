import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// ============================================================================
// INTERFACES
// ============================================================================

interface TypeConcertation {
  nom: string;
  couleur: string;
  frequence: string;
  moisDeDebut: number[] | null;
}

interface Evenement {
  id: string;
  type: string;
  date: Date;
  numero: number;
  titre: string;
  personnalise?: boolean;
}

// ============================================================================
// CONFIGURATION ET CONSTANTES
// ============================================================================

const TYPES_CONCERTATION: { [key: string]: TypeConcertation } = {
  AG: { 
    nom: 'AG', 
    couleur: '#9C27B0', 
    frequence: 'semestrielle',
    moisDeDebut: [0, 6] // Janvier et Juillet
  },
  COMITE: { 
    nom: 'Comité de direction', 
    couleur: '#8BC34A', 
    frequence: 'mensuelle',
    moisDeDebut: null
  },
  CONSEIL: { 
    nom: 'Conseil de direction', 
    couleur: '#00BCD4', 
    frequence: 'trimestrielle',
    moisDeDebut: [0, 3, 6, 9] // Janvier, Avril, Juillet, Octobre
  }
};

const MOIS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

const JOURS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

// ============================================================================
// COMPOSANT
// ============================================================================

@Component({
  selector: 'app-calendrier',
  templateUrl: './calendrier.html',
  styleUrls: ['./calendrier.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class Calendrier implements OnInit {
  // Propriétés publiques accessibles dans le template
  anneeActuelle: number = new Date().getFullYear();
  evenements: Evenement[] = [];
  modeEdition: boolean = false;
  eventSelectionne: Evenement | null = null;
  
  // Constantes exposées au template
  readonly TYPES_CONCERTATION = TYPES_CONCERTATION;
  readonly MOIS = MOIS;
  readonly JOURS = JOURS;

  ngOnInit(): void {
    this.genererEvenementsAnnuels();
  }

  // ============================================================================
  // MÉTHODES DE GÉNÉRATION
  // ============================================================================

  genererEvenementsAnnuels(): void {
    this.evenements = this.genererEvenements(this.anneeActuelle);
  }

  private genererEvenements(annee: number): Evenement[] {
    const evenements: Evenement[] = [];
    const compteurs: { [key: string]: number } = {
      AG: 1,
      COMITE: 1,
      CONSEIL: 1
    };

    // AG - 2 fois par an (Janvier et Juillet)
    TYPES_CONCERTATION['AG'].moisDeDebut?.forEach(mois => {
      evenements.push({
        id: `ag-${mois}-${annee}`,
        type: 'AG',
        date: new Date(annee, mois, 15),
        numero: compteurs['AG']++,
        titre: 'Assemblée Générale'
      });
    });

    // Comité de direction - tous les mois
    for (let mois = 0; mois < 12; mois++) {
      evenements.push({
        id: `comite-${mois}-${annee}`,
        type: 'COMITE',
        date: new Date(annee, mois, 10),
        numero: compteurs['COMITE']++,
        titre: 'Comité de direction'
      });
    }

    // Conseil de direction - tous les 3 mois (Janvier, Avril, Juillet, Octobre)
    TYPES_CONCERTATION['CONSEIL'].moisDeDebut?.forEach(mois => {
      evenements.push({
        id: `conseil-${mois}-${annee}`,
        type: 'CONSEIL',
        date: new Date(annee, mois, 20),
        numero: compteurs['CONSEIL']++,
        titre: 'Conseil de direction'
      });
    });

    return evenements.sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  // ============================================================================
  // MÉTHODES UTILITAIRES
  // ============================================================================

  obtenirJoursDuMois(mois: number): Array<{ date: Date; horseMois: boolean }> {
    const premierJour = new Date(this.anneeActuelle, mois, 1);
    const dernierJour = new Date(this.anneeActuelle, mois + 1, 0);
    
    const jours: Array<{ date: Date; horseMois: boolean }> = [];
    const premierJourSemaine = premierJour.getDay() === 0 ? 6 : premierJour.getDay() - 1;
    
    // Jours du mois précédent
    for (let i = premierJourSemaine - 1; i >= 0; i--) {
      const jour = new Date(this.anneeActuelle, mois, -i);
      jours.push({ date: jour, horseMois: true });
    }
    
    // Jours du mois actuel
    for (let i = 1; i <= dernierJour.getDate(); i++) {
      jours.push({ date: new Date(this.anneeActuelle, mois, i), horseMois: false });
    }
    
    // Jours du mois suivant
    const joursRestants = 42 - jours.length;
    for (let i = 1; i <= joursRestants; i++) {
      jours.push({ date: new Date(this.anneeActuelle, mois + 1, i), horseMois: true });
    }
    
    return jours;
  }

  obtenirEvenementsPourDate(date: Date): Evenement[] {
    return this.evenements.filter(event => 
      this.sontDatesSimilaires(event.date, date)
    );
  }

  sontDatesSimilaires(date1: Date, date2: Date): boolean {
    return date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
  }

  estAujourdhui(date: Date): boolean {
    const aujourdhui = new Date();
    return this.sontDatesSimilaires(date, aujourdhui);
  }

  obtenirProchainsEvenements(): Evenement[] {
    const maintenant = new Date();
    return this.evenements
      .filter(e => e.date >= maintenant)
      .slice(0, 10);
  }

  obtenirNomFrequence(frequence: string): string {
    switch(frequence) {
      case 'mensuelle': return 'Mensuel';
      case 'trimestrielle': return 'Trimestriel';
      case 'semestrielle': return 'Semestriel';
      default: return frequence;
    }
  }

  formaterDate(date: Date): string {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  formaterDateCourte(date: Date): string {
    return date.toLocaleDateString('fr-FR');
  }

  obtenirDateISO(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  obtenirTypesConcertationArray(): Array<{ key: string, value: TypeConcertation }> {
    return Object.entries(TYPES_CONCERTATION).map(([key, value]) => ({ key, value }));
  }

  obtenirMoisArray(): number[] {
    return Array.from({ length: 12 }, (_, i) => i);
  }

  // ============================================================================
  // HANDLERS D'ÉVÉNEMENTS
  // ============================================================================

  changerAnnee(direction: number): void {
    this.anneeActuelle += direction;
    this.genererEvenementsAnnuels();
    this.eventSelectionne = null;
  }

  allerAujourdhui(): void {
    this.anneeActuelle = new Date().getFullYear();
    this.genererEvenementsAnnuels();
    this.eventSelectionne = null;
  }

  toggleModeEdition(): void {
    this.modeEdition = !this.modeEdition;
  }

  selectionnerEvenement(event: Evenement): void {
    this.eventSelectionne = event;
  }

  fermerDetailsEvenement(): void {
    this.eventSelectionne = null;
  }

  ajouterEvenement(type: string): void {
    const nouveauEvent: Evenement = {
      id: `custom-${Date.now()}`,
      type: type,
      date: new Date(this.anneeActuelle, 0, 1),
      numero: this.evenements.filter(e => e.type === type).length + 1,
      titre: TYPES_CONCERTATION[type].nom,
      personnalise: true
    };
    this.evenements = [...this.evenements, nouveauEvent]
      .sort((a, b) => a.date.getTime() - b.date.getTime());
    
    // Recalculer les numéros
    this.recalculerNumeros();
  }

  supprimerEvenement(id: string): void {
    this.evenements = this.evenements.filter(e => e.id !== id);
    this.recalculerNumeros();
    this.eventSelectionne = null;
  }

  modifierDateEvenement(id: string, nouvelleDate: string): void {
    this.evenements = this.evenements.map(e => 
      e.id === id ? { ...e, date: new Date(nouvelleDate) } : e
    ).sort((a, b) => a.date.getTime() - b.date.getTime());
    
    // Recalculer les numéros si l'année a changé
    const event = this.evenements.find(e => e.id === id);
    if (event && event.date.getFullYear() !== this.anneeActuelle) {
      this.anneeActuelle = event.date.getFullYear();
      this.genererEvenementsAnnuels();
    } else {
      this.recalculerNumeros();
    }
  }

  private recalculerNumeros(): void {
    const compteurs: { [key: string]: number } = {
      AG: 1,
      COMITE: 1,
      CONSEIL: 1
    };

    this.evenements = this.evenements.map(e => ({
      ...e,
      numero: compteurs[e.type]++
    }));
  }
}