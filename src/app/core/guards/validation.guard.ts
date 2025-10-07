// auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthenticationService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class ValidationGuard implements CanActivate {

  constructor(private auth: AuthenticationService, private router: Router) {}

  canActivate(): boolean {
    const user = this.auth.getcurrentuser();

    if (!user || !this.auth.getAccessToken()) {
      // pas connecté → login
      this.router.navigate(['/auth/login']);
      return false;
    }

    if (user.status === true) {
      // compte déjà validé → dashboard
      this.router.navigate(['/dash']);
      return false;
    }

    return true; // compte connecté mais non validé
  }
}
