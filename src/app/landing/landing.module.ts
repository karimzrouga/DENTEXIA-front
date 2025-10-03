import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LandingRoutingModule } from './landing-routing.module';

import { LandingComponent } from './landing.component';
import { LandingFooterComponent } from './layout/landing-footer/landing-footer.component';
import { LandingHeaderComponent } from './layout/landing-header/landing-header.component';
import { ContactComponent } from './contact/contact.component';
import { DesignDentaireComponent } from './design-dentaire/design-dentaire.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { ServicesComponent } from './services/services.component';


@NgModule({
  declarations: [LandingComponent, LandingFooterComponent,
     LandingHeaderComponent, ContactComponent,
      DesignDentaireComponent,AppointmentComponent,ServicesComponent],
  imports: [
    CommonModule,
    LandingRoutingModule,
  ],

})
export class LandingModule { }
