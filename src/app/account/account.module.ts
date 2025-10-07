import { NgOtpInputModule } from 'ng-otp-input';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Page Route
import { AccountRoutingModule } from './account-routing.module';

// Component
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ValidationComponent } from './validation/validation.component';


@NgModule({
  declarations: [
    LoginComponent,
    RegisterComponent,ValidationComponent


  ],
  imports: [
    CommonModule,
    NgOtpInputModule,
    AccountRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class AccountModule { }
