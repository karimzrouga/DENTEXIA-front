import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListComponent } from './list/list.component';
import { ProfileSettingsComponent } from './profile-settings/profile-settings.component';
import { PaymentComponent } from './payment/payment.component';

const routes: Routes = [
  { path: '', component: ListComponent },
  { path: 'profile', component: ProfileSettingsComponent },
  { path: 'payment/:id', component: PaymentComponent },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClientRoutingModule { }
