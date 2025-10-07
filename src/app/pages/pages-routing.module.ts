import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [


  {
    path: 'setting', loadChildren: () => import('./setting/setting.module').then(m => m.SettingModule)
  },
  {
    path: 'clients', loadChildren: () => import('./client/client.module').then(m => m.ClientModule)
  },
  {
    path: 'commandes', loadChildren: () => import('./commande/commande.module').then(m => m.CommandeModule)
  },



];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
