import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesignDentaireComponent } from './design-dentaire.component';

describe('DesignDentaireComponent', () => {
  let component: DesignDentaireComponent;
  let fixture: ComponentFixture<DesignDentaireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DesignDentaireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DesignDentaireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
