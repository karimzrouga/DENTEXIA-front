import { ClientAuthGuard } from './core/guards/.clientauth.guard';
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Component
import { LayoutComponent } from './layouts/layout.component';
import { AuthlayoutComponent } from './account/authlayout/authlayout.component';
import { LandingComponent } from './landing/landing.component';
import { AdminAuthGuard } from './core/guards/adminauth.guard';

const routes: Routes = [

  { path: '', component: LandingComponent, loadChildren: () => import('./landing/landing.module').then(m => m.LandingModule) },

  { path: 'dash', component: LayoutComponent, loadChildren: () => import('./pages/admin/admin.module').then(m => m.AdminModule), canActivate: [AdminAuthGuard] },

  { path: 'auth', component: AuthlayoutComponent, loadChildren: () => import('./account/account.module').then(m => m.AccountModule), },

 { path: 'client', component: LayoutComponent, loadChildren: () => import('./pages/client/client.module').then(m => m.ClientModule), canActivate: [ClientAuthGuard] }

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
