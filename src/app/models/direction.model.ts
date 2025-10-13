// src/app/models/direction.model.ts

/**
 * Définit la structure des données d'une Direction.
 * Utilisée pour typer les objets Direction (pour la lecture ou l'écriture).
 */
export interface Direction {
  // Le type 'number' garantit que l'ID est un nombre (clé primaire de la BD).
  idDc: number; 
  
  // Le type 'string' garantit que le libellé est une chaîne de caractères.
  libelleDir: string; 
}