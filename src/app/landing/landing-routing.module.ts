import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './landing.component';
import { ContactComponent } from './contact/contact.component';
import { DesignDentaireComponent } from './design-dentaire/design-dentaire.component';
import { ServicesComponent } from './services/services.component';
import { LandingGuard } from '../core/guards/landing.guard';
import { TermConditionsComponent } from './term-conditions/term-conditions.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';

const routes: Routes = [
  { path: '', component: LandingComponent,   canActivate: [LandingGuard] },
  { path: 'contact', component: ContactComponent ,canActivate: [LandingGuard] },
  { path: 'design-dentaire', component: DesignDentaireComponent ,canActivate: [LandingGuard]  },
  { path: 'termconditions', component: TermConditionsComponent ,canActivate: [LandingGuard] },
  { path: 'privacy', component: PrivacyPolicyComponent ,canActivate: [LandingGuard] },
  { path: 'services', component: ServicesComponent ,canActivate: [LandingGuard]  }

];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LandingRoutingModule { }
