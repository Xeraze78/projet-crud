import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TerrainsList } from './terrains-list';

describe('TerrainsList', () => {
  let component: TerrainsList;
  let fixture: ComponentFixture<TerrainsList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TerrainsList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TerrainsList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
