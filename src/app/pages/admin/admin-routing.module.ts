import { ClientComponent } from './client/client.component';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccueilComponent } from './setting/accueil/accueil.component';
import { ServiceComponent } from './setting/service/service.component';
import { ProfileSettingsComponent } from './setting/profile-settings/profile-settings.component';
import { CommandeComponent } from './commande/commande.component';
import { TypecommandeComponent } from './typecommande/typecommande.component';
import { DashboardComponent } from './dashboard/dashboard.component';

const routes: Routes = [


  { path: '', redirectTo: '', pathMatch: 'full' },
  { path: '', component: DashboardComponent },

  { path: 'acceuil', component: AccueilComponent },
  { path: 'service', component: ServiceComponent },
  { path: 'profile', component: ProfileSettingsComponent },
  { path: 'setting', component: AccueilComponent },
  { path: 'clients', component: ClientComponent },
  { path: 'commandes', component: CommandeComponent },
  { path: 'types', component: TypecommandeComponent },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
