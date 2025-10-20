import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DesginComponent } from './desgin.component';

describe('ServiceComponent', () => {
  let component: DesginComponent;
  let fixture: ComponentFixture<DesginComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DesginComponent]
    });
    fixture = TestBed.createComponent(DesginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
