import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './landing.component';
import { ContactComponent } from './contact/contact.component';
import { DesignDentaireComponent } from './design-dentaire/design-dentaire.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { ServicesComponent } from './services/services.component';
import { LandingGuard } from '../core/guards/landing.guard';

const routes: Routes = [
  { path: '', component: LandingComponent,   canActivate: [LandingGuard] },
  { path: 'contact', component: ContactComponent ,canActivate: [LandingGuard] },
  { path: 'design-dentaire', component: DesignDentaireComponent ,canActivate: [LandingGuard]  },
  { path: 'appointment', component: AppointmentComponent ,canActivate: [LandingGuard] },
  { path: 'services', component: ServicesComponent ,canActivate: [LandingGuard]  }

];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LandingRoutingModule { }
