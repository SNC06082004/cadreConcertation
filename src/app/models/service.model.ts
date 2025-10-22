// src/app/models/service.model.ts

import { Direction } from './direction.model'; // Importe l'interface Direction

/**
 * Définit la structure des données d'un Service.
 */
export interface Service {
  // Identifiant du Service
  idServ: number; 
  
  // Nom du Service
  libelleServ: string; 
  
  // Clé étrangère vers la Direction (nécessaire pour la persistance en BD)
  idDc: number; 
  
  /**
   * Optionnel : Représente l'objet Direction complet.
   * Il est souvent inclus dans la réponse API (join Sequelize) pour afficher le libellé.
   * Le '?' indique qu'il est facultatif et peut être absent.
   */
  direction?: { // Objet inclus par Sequelize dans la route GET
    libelleDir: string;
  };
  //direction?: Direction; 
}
export type ServiceCreationData = {
  libelleServ: string;
  idDc: number;
};