import { Terrain } from './terrain.model';
import { Utilisateur } from './utilisateur.model';

export interface Reservation{
  id: number;
  Utilisateur: utilisateur{};
  Terrain: terrain;
  reservation: number;
  datedebut: ;
}
