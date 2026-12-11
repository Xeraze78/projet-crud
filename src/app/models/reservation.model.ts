import { Terrain } from './terrain.model';
import { Utilisateur } from './utilisateur.model';

export interface Reservation{
  id : number;
  utilisateur : Utilisateur[];
  terrain : Terrain[];
  reservation : number;
  dateDebut : Date;
  dateFin : Date;
}

