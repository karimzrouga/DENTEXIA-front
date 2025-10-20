// auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthenticationService } from '../services/auth.service';
import { User } from '../models/auth.models';

@Injectable({
    providedIn: 'root'
})
export class ClientAuthGuard implements CanActivate {

    constructor(private auth: AuthenticationService, private router: Router) { }

    canActivate(): boolean {
        const user = this.auth.getcurrentuser();

        if (!user || !this.auth.getAccessToken()) {

            // pas connecté → login
            this.router.navigate(['/auth/login']);
            return false;
        }
        if (!this.auth.isClient()) {
            this.router.navigate(['/']);

        }
        if (!this.auth.isValidated()) {
            // compte non validé → validation
            this.router.navigate(['/auth/validation']);
            return false;
        }

        return true; // compte connecté et validé
    }
}
