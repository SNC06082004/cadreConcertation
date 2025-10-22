export interface Evenement {
  id: string;
  type: string;
  date: Date;
  numero: number;
  titre: string;
  personnalise?: boolean;
  annee: number;
}