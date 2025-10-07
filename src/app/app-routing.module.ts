import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Component
import { LayoutComponent } from './layouts/layout.component';
import { AuthlayoutComponent } from './authlayout/authlayout.component';
import { LandingComponent } from './landing/landing.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [

  { path: '', component: LandingComponent, 
    loadChildren: () => import('./landing/landing.module').then(m => m.LandingModule)
 },


  { path: 'dash', component: LayoutComponent, loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule) , canActivate: [AuthGuard]},
  //canActivate: [AuthGuard] 

  // { path: 'pages', component: AuthlayoutComponent, loadChildren: () => import('./extraspages/extraspages.module').then(m => m.ExtraspagesModule) },

  { path: 'auth', component: AuthlayoutComponent, loadChildren: () => import('./account/account.module').then(m => m.AccountModule),  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
