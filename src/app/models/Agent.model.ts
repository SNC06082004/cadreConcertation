// src/app/models/agent.model.ts (ou dans le .ts du composant si vous préférez)
export interface Agent {
  idAg: number;        // Correspond à idAg
  sexe: string;        // Correspond à sexe (Genre)
  nomAg: string;       // Correspond à nomAg (Nom)
  prenomAg: string;    // Correspond à prenomAg (Prénom)
  structure: string;   // Correspond à structure
  fonction: string;    // Correspond à fonction
  region: string;      // Correspond à region
  telAg: number;       // Correspond à telAg (Contact)
  emailAg: string;     // Correspond à emailAg (Email)
  role: string;        // Correspond à role
  idServ?: number;     // Clé étrangère pour 'Service n°' (optionnel si non inclus dans le GET)
  service?: { idServ: number }; // Si vous faites une inclusion Sequelize du Service
}