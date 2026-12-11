import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TerrainsForm } from './terrains-form';

describe('TerrainsForm', () => {
  let component: TerrainsForm;
  let fixture: ComponentFixture<TerrainsForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TerrainsForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TerrainsForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
