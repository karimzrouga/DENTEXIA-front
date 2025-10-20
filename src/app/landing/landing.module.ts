import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LandingRoutingModule } from './landing-routing.module';

import { LandingComponent } from './landing.component';
import { LandingFooterComponent } from './layout/landing-footer/landing-footer.component';
import { LandingHeaderComponent } from './layout/landing-header/landing-header.component';
import { ContactComponent } from './contact/contact.component';
import { DesignDentaireComponent } from './design-dentaire/design-dentaire.component';
import { ServicesComponent } from './services/services.component';
import { ReactiveFormsModule } from '@angular/forms';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermConditionsComponent } from './term-conditions/term-conditions.component';


@NgModule({
  declarations: [LandingComponent, LandingFooterComponent,
     LandingHeaderComponent, ContactComponent,PrivacyPolicyComponent,TermConditionsComponent,
      DesignDentaireComponent,ServicesComponent],
  imports: [
    CommonModule,
    LandingRoutingModule,ReactiveFormsModule
  ],

})
export class LandingModule { }
