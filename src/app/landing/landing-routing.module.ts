import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingComponent } from './landing.component';
import { ContactComponent } from './contact/contact.component';
import { DesignDentaireComponent } from './design-dentaire/design-dentaire.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { ServicesComponent } from './services/services.component';

const routes: Routes = [
  { path: '', component: LandingComponent, },
  { path: 'contact', component: ContactComponent },
  { path: 'design-dentaire', component: DesignDentaireComponent },
  { path: 'appointment', component: AppointmentComponent },
  { path: 'services', component: ServicesComponent }

];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LandingRoutingModule { }
