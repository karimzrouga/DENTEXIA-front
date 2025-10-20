import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TypecommandeComponent } from './typecommande.component';


describe('typecommande', () => {
  let component: TypecommandeComponent;
  let fixture: ComponentFixture<TypecommandeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TypecommandeComponent]
    });
    fixture = TestBed.createComponent(TypecommandeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
