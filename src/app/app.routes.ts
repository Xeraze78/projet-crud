import { Routes } from '@angular/router';
import { TerrainsList } from './components/terrains-list/terrains-list';
import { TerrainsForm } from './components/terrains-form/terrains-form';
import { Reservations } from './components/reservations/reservations';

export const routes: Routes = [
  { path: '', redirectTo: 'terrains', pathMatch: 'full' },
  { path: 'terrains', component: TerrainsList },
  { path: 'terrains/nouveau', component: TerrainsForm },
  { path: 'terrains/modifier/:id', component: TerrainsForm },
  { path: 'reservations', component: Reservations },
];
