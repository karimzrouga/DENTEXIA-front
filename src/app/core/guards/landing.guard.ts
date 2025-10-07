// auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthenticationService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class LandingGuard implements CanActivate {

  constructor(private auth: AuthenticationService, private router: Router) {}

  canActivate(): boolean {
    const user = this.auth.getcurrentuser();

    if (user?.status === false) {
      // connecté mais non validé → uniquement validation
      this.router.navigate(['/auth/validation']);
      return false;
    }

    // utilisateur validé ou non connecté → accès autorisé
    return true;
  }
}


