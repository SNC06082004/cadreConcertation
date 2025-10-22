import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CalendarStockService, CadreConcertation, JourFerie } from '../calendar-stock.service';
import { forkJoin } from 'rxjs';

interface TypeConcertation {
  nom: string;
  couleur: string;
}

const TYPES_CONCERTATION: { [key: string]: TypeConcertation } = {
  AG: { nom: 'AG', couleur: '#9C27B0' },
  COMITE: { nom: 'Comité de direction', couleur: '#8BC34A' },
  CONSEIL: { nom: 'Conseil de direction', couleur: '#00BCD4' }
};

const MOIS = [
  'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
  'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

const JOURS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

@Component({
  selector: 'app-calendrier',
  templateUrl: './calendrier.html',
  styleUrls: ['./calendrier.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  providers: [CalendarStockService]
})
export class Calendrier implements OnInit {
  anneeActuelle: number = new Date().getFullYear();
  cadres: CadreConcertation[] = [];
  joursFeries: JourFerie[] = [];
  modeEdition: boolean = false;
  cadreSelectionne: CadreConcertation | null = null;
  chargementEnCours: boolean = false;
  
  readonly TYPES_CONCERTATION = TYPES_CONCERTATION;
  readonly MOIS = MOIS;
  readonly JOURS = JOURS;

  constructor(private calendrierService: CalendarStockService) {}

  ngOnInit(): void {
    this.chargerDonnees();
  }

  // ===== CHARGEMENT OPTIMISÉ =====
  chargerDonnees(): void {
    this.chargementEnCours = true;
    
    // Charger en parallèle pour accélérer
    forkJoin({
      cadres: this.calendrierService.getCadres(this.anneeActuelle),
      feries: this.calendrierService.getJoursFeries()
    }).subscribe({
      next: (result) => {
        this.cadres = result.cadres.map(c => ({
          ...c,
          dateConcertation: new Date(c.dateConcertation)
        }));
        this.joursFeries = result.feries;
        
        // Initialiser si aucun cadre trouvé
        if (this.cadres.length === 0) {
          this.initialiserCadres();
        } else {
          this.chargementEnCours = false;
        }
      },
      error: (error: any) => {
        console.error('Erreur chargement:', error);
        this.chargementEnCours = false;
      }
    });
  }

  initialiserCadres(): void {
    this.calendrierService.initialiserCadres(this.anneeActuelle).subscribe({
      next: (cadres) => {
        this.cadres = cadres.map(c => ({
          ...c,
          dateConcertation: new Date(c.dateConcertation)
        }));
        this.chargementEnCours = false;
        console.log('✓ Cadres initialisés');
      },
      error: (error: any) => {
        console.error('Erreur initialisation:', error);
        this.chargementEnCours = false;
      }
    });
  }

  // ===== NAVIGATION =====
  changerAnnee(direction: number): void {
    this.anneeActuelle += direction;
    this.chargerDonnees();
    this.cadreSelectionne = null;
  }

  allerAujourdhui(): void {
    this.anneeActuelle = new Date().getFullYear();
    this.chargerDonnees();
    this.cadreSelectionne = null;
  }

  toggleModeEdition(): void {
    this.modeEdition = !this.modeEdition;
  }

  // ===== UTILITAIRES CALENDRIER =====
  obtenirJoursDuMois(mois: number): Array<{ date: Date; horseMois: boolean; estFerie: boolean; estDimanche: boolean }> {
    const premierJour = new Date(this.anneeActuelle, mois, 1);
    const dernierJour = new Date(this.anneeActuelle, mois + 1, 0);
    
    const jours: Array<{ date: Date; horseMois: boolean; estFerie: boolean; estDimanche: boolean }> = [];
    const premierJourSemaine = premierJour.getDay() === 0 ? 6 : premierJour.getDay() - 1;
    
    // Jours du mois précédent
    for (let i = premierJourSemaine - 1; i >= 0; i--) {
      const jour = new Date(this.anneeActuelle, mois, -i);
      jours.push({ 
        date: jour, 
        horseMois: true,
        estFerie: this.verifierJourFerie(jour),
        estDimanche: jour.getDay() === 0
      });
    }
    
    // Jours du mois actuel
    for (let i = 1; i <= dernierJour.getDate(); i++) {
      const jour = new Date(this.anneeActuelle, mois, i);
      jours.push({ 
        date: jour, 
        horseMois: false,
        estFerie: this.verifierJourFerie(jour),
        estDimanche: jour.getDay() === 0
      });
    }
    
    // Jours du mois suivant
    const joursRestants = 42 - jours.length;
    for (let i = 1; i <= joursRestants; i++) {
      const jour = new Date(this.anneeActuelle, mois + 1, i);
      jours.push({ 
        date: jour, 
        horseMois: true,
        estFerie: this.verifierJourFerie(jour),
        estDimanche: jour.getDay() === 0
      });
    }
    
    return jours;
  }

  verifierJourFerie(date: Date): boolean {
    const jour = date.getDate();
    const mois = date.getMonth() + 1;
    
    return this.joursFeries.some(f => f.jour === jour && f.mois === mois);
  }

  obtenirCadresPourDate(date: Date): CadreConcertation[] {
    return this.cadres.filter(cadre => 
      this.sontDatesSimilaires(cadre.dateConcertation, date)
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

  obtenirProchainsEvenements(): CadreConcertation[] {
    const maintenant = new Date();
    return this.cadres
      .filter(c => c.dateConcertation >= maintenant)
      .slice(0, 10);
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

  obtenirJourFeriePourDate(date: Date): JourFerie | undefined {
    const jour = date.getDate();
    const mois = date.getMonth() + 1;
    return this.joursFeries.find(f => f.jour === jour && f.mois === mois);
  }

  // ===== GESTION DES CADRES =====
  selectionnerCadre(cadre: CadreConcertation): void {
    this.cadreSelectionne = cadre;
  }

  fermerDetailsCadre(): void {
    this.cadreSelectionne = null;
  }

  // ===== CLIC SUR UNE DATE (MODE ÉDITION) =====
  clicSurDate(date: Date, horseMois: boolean): void {
    if (!this.modeEdition || horseMois) return;
    
    // Vérifier si c'est un dimanche ou jour férié
    if (date.getDay() === 0) {
      alert('❌ Impossible de programmer un cadre le dimanche');
      return;
    }
    
    if (this.verifierJourFerie(date)) {
      const ferie = this.obtenirJourFeriePourDate(date);
      alert(`❌ Impossible de programmer un cadre le ${ferie?.raison}`);
      return;
    }
    
    // Vérifier si la date est déjà occupée
    const dejaOccupee = this.obtenirCadresPourDate(date).length > 0;
    if (dejaOccupee) {
      alert('❌ Cette date est déjà occupée par un autre cadre');
      return;
    }
    
    // Demander le type de cadre
    this.afficherDialogueTypeCadre(date);
  }

  afficherDialogueTypeCadre(date: Date): void {
    const choix = prompt(
      '📅 Quel type de cadre souhaitez-vous programmer ?\n\n' +
      '1 - AG (Assemblée Générale)\n' +
      '2 - COMITE (Comité de direction)\n' +
      '3 - CONSEIL (Conseil de direction)\n\n' +
      'Entrez le numéro correspondant (1, 2 ou 3):'
    );
    
    let type: string | null = null;
    
    switch(choix) {
      case '1': type = 'AG'; break;
      case '2': type = 'COMITE'; break;
      case '3': type = 'CONSEIL'; break;
      default:
        if (choix !== null) {
          alert('❌ Choix invalide');
        }
        return;
    }
    
    this.creerCadreExtraordinaire(type, date);
  }

  creerCadreExtraordinaire(type: string, date: Date): void {
    // Calculer le prochain numéro pour ce type
    const cadresDuType = this.cadres.filter(c => c.type === type);
    const prochainNumero = cadresDuType.length > 0 
      ? Math.max(...cadresDuType.map(c => c.numero)) + 1 
      : 1;
    
    const nouveauCadre: Partial<CadreConcertation> = {
      type: type,
      numero: prochainNumero,
      dateConcertation: date,
      session: `${TYPES_CONCERTATION[type].nom} Extraordinaire ${prochainNumero}`,
      estExtraordinaire: true
    };
    
    this.calendrierService.creerCadre(nouveauCadre).subscribe({
      next: (cadre) => {
        this.cadres = [...this.cadres, {
          ...cadre,
          dateConcertation: new Date(cadre.dateConcertation)
        }].sort((a, b) => a.dateConcertation.getTime() - b.dateConcertation.getTime());
        
        console.log('✓ Cadre créé avec succès');
        alert('✅ Cadre de concertation programmé avec succès !');
      },
      error: (error: any) => {
        console.error('Erreur création cadre:', error);
        alert('❌ Erreur lors de la création du cadre');
      }
    });
  }

  supprimerCadre(id: number | undefined): void {
    if (!id) return;
    
    const cadre = this.cadres.find(c => c.idCa === id);
    if (!cadre) return;
    
    if (!cadre.estExtraordinaire) {
      alert('❌ Impossible de supprimer un cadre ordinaire. Vous pouvez uniquement modifier sa date.');
      return;
    }
    
    if (!confirm('⚠️ Êtes-vous sûr de vouloir supprimer ce cadre extraordinaire ?')) {
      return;
    }
    
    this.calendrierService.supprimerCadre(id).subscribe({
      next: () => {
        this.cadres = this.cadres.filter(c => c.idCa !== id);
        this.cadreSelectionne = null;
        console.log('✓ Cadre supprimé');
      },
      error: (error: any) => {
        console.error('Erreur suppression:', error);
        alert('❌ ' + (error.error?.error || 'Erreur lors de la suppression'));
      }
    });
  }

  modifierDateCadre(id: number | undefined, nouvelleDate: string): void {
    if (!id) return;
    
    const dateObj = new Date(nouvelleDate);
    
    this.calendrierService.modifierCadre(id, { dateConcertation: dateObj }).subscribe({
      next: (cadreModifie) => {
        this.cadres = this.cadres.map(c => 
          c.idCa === id ? { ...cadreModifie, dateConcertation: new Date(cadreModifie.dateConcertation) } : c
        ).sort((a, b) => a.dateConcertation.getTime() - b.dateConcertation.getTime());
        
        console.log('✓ Date modifiée');
      },
      error: (error: any) => {
        console.error('Erreur modification:', error);
        alert('❌ Erreur lors de la modification de la date');
        // Recharger pour annuler le changement
        this.chargerDonnees();
      }
    });
  }
}