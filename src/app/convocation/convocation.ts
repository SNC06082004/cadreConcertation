import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-convocation',
  imports: [CommonModule],
  templateUrl: './convocation.html',
  styleUrl: './convocation.css'
})
export class Convocation {

  // Données pour la lettre
  ministere = "MINISTERE DE L'ECONOMIE, DES FINANCES ET DE LA PROSPECTIVE";
  secretariat = "SECRETARIAT GENERAL";
  directionGenerale = "DIRECTION GENERALE DES SYSTEMES D'INFORMATION";
  pays = "BURKINA FASO";
  devise = "Unité - Progrès - Justice";
  villeDate = "Ouagadougou le 07 MAI 2024";
  numeroRef = "N° 2024____MEFP/SG/DGSI";
  objet = "session ordinaire 2024-01 CD-DGSI";

  piecesJointes = [
    "Compte rendu du dernier Comité de direction de la DGSI",
    "Tableau des missions et tâches à examiner"
  ];

  ordreDuJour = [
    "Examen du tableau des missions et tâches (CAT);",
    "Examen du fonctionnement des services des mois de janvier à avril 2024 et perspective pour le mois de mai 2024 (Tout membre du CD)",
    "Informations",
    "Rapport d'activité 2023 de la DGSI (CSISE);",
    "Rapport de performance 2023 de la DGSI (CSISE);",
    "Divers."
  ];

  dispositions = [
    "Chaque responsable de dossier inscrit à l'ordre du jour rédigera les documents y afférents et les transmettra à tous les membres du comité de direction par courrier électronique dans les délais indiqués ; tout autre document joint comme source d'information ou de vérification serait le bienvenu ;",
    "L’échéance de transmission de tous les documents est le mercredi 08 mai 2024 à 18h."
  ];

  directeurGeneral = "D. Lassane OUEDRAOGO";
  titreDirecteur = "Chevalier de l'Ordre de l'Etalon";
  contactInfo = {
    ref: "Ps-GCR/EN-01 Version : 04-2023",
    adresse: "876 avenue du Burkina, secteur 3",
    email: "E-mail: it@finances.gov.bf",
    bp: "01 BP 1132 Ouagadougou 01",
    tel: "Tél 25 49 00 66",
    web: "Web: www.it.finances.bf"
  };

  constructor() { }

  ngOnInit(): void {
  }

}

