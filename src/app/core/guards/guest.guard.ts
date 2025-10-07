// auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthenticationService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class GuestGuard implements CanActivate {

  constructor(private auth: AuthenticationService, private router: Router) {}

  canActivate(): boolean {
    const user = this.auth.getcurrentuser();

    if (user?.status === true) {
      // utilisateur connecté et validé → dashboard
      this.router.navigate(['/dash']);
      return false;
    }

    if (user?.status === false) {
      // utilisateur connecté mais non validé → validation
      this.router.navigate(['/auth/validation']);
      return false;
    }

    // visiteur non connecté → accès autorisé
    return true;
  }
}

