import { ValidationComponent } from './validation/validation.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Component
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { GuestGuard } from '../core/guards/guest.guard';
import { ValidationGuard } from '../core/guards/validation.guard';

const routes: Routes = [

  {
    path: 'login',
    component: LoginComponent, canActivate: [GuestGuard]
  },
  {
    path: 'register',
    component: RegisterComponent, canActivate: [GuestGuard]
  },
  {
    path: 'validation',
    component: ValidationComponent, canActivate: [ValidationGuard]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountRoutingModule { }
