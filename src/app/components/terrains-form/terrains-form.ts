import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { TerrainService } from '../../services/terrain.service';
import { CoordonneesService } from '../../services/coordonnees.service';
import { Terrain } from '../../models/terrain.model';
import { Coordonnees } from '../../models/coordonnees.model';

@Component({
  selector: 'app-terrains-form',
  standalone: true,
  imports: [FormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './terrains-form.html',
  styleUrl: './terrains-form.css',
})
export class TerrainsForm implements OnInit {
  private readonly terrainService = inject(TerrainService);
  private readonly coordService = inject(CoordonneesService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  terrain: Terrain = { nom: '', quantite: 1, description: '' };
  coord: Coordonnees = { latitude: 0, longitude: 0 };

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.terrainService.getById(+id).subscribe(t => (this.terrain = t));
      this.coordService.getAll().subscribe(list => {
        const found = list.find(c => c.terrainId === +id);
        if (found) this.coord = found;
      });
    }
  }

  onSubmit(): void {
    const req = this.terrain.id
      ? this.terrainService.update(this.terrain.id, this.terrain)
      : this.terrainService.create(this.terrain);

    req.subscribe(savedTerrain => {
      this.coord.terrainId = savedTerrain.id;
      const coordReq = this.coord.id
        ? this.coordService.update(this.coord.id, this.coord)
        : this.coordService.create(this.coord);

      coordReq.subscribe(() => this.router.navigate(['/terrains']));
    });
  }
}
