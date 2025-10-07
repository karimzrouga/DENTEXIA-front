import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from 'src/app/core/models/auth.models';

import { AuthenticationService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-validation',
  templateUrl: './validation.component.html',
  styleUrls: ['./validation.component.scss']
})

// Login Component
export class ValidationComponent {
  constructor(
    private authService: AuthenticationService, private router: Router,
  ) {

  }
 ngOnInit(): void {
  const storedUser = localStorage.getItem('currentUser');
  const user: User | null = storedUser ? JSON.parse(storedUser) : null;
  if (!user || user.status) {
    this.router.navigate(['/auth/login']);
  }
}




  async logout() {
    await this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

}
