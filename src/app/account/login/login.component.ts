import { jwtDecode } from 'jwt-decode';
import { Component } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from 'src/app/core/services/auth.service';
import { UserService } from 'src/app/core/services/UserService.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

// Login Component
export class LoginComponent {

  // Login Form
  loginForm!: UntypedFormGroup;
  submitted = false;
  fieldTextType!: boolean;
  error = '';
  returnUrl!: string;

  toast!: false;

  // set the current year
  year: number = new Date().getFullYear();
  remembered !: boolean

  constructor(private formBuilder: UntypedFormBuilder,
    private authenticationService: AuthenticationService, private router: Router, private userService: UserService,
    private toastrService: ToastrService, private route: ActivatedRoute) {
    // redirect to home if already logged in
    if (this.authenticationService.currentUserValue) {
      this.router.navigate(['/']);
    }
  }

  ngOnInit(): void {

    /**
     * Form Validatyion
     */
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
    // Load remembered email
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    this.remembered = localStorage.getItem('remembered') === 'true';
    if (rememberedEmail) {
      this.loginForm.get('email')?.setValue(rememberedEmail);
    }
  }

  // convenience getter for easy access to form fields
  get f() { return this.loginForm.controls; }

  /**
   * Form submit
   */
  onSubmit() {
    this.submitted = true;
    if (this.loginForm.invalid) {
      return;
    }

    this.authenticationService.login(this.f['email'].value, this.f['password'].value)
      .subscribe((data: any) => {
        if (data && data.token) {

          // Stocker les tokens
          localStorage.setItem('access_token', data.token);
          localStorage.setItem('refresh_token', data.refreshToken);

          // Décoder le JWT
          const decodedToken: any = jwtDecode(data.token);
          // Convertir en boolean de manière sûre
          const status: boolean = !!decodedToken.status;

          // Stocker les infos du token décodé
          /* localStorage.setItem('currentUser', JSON.stringify({
             id: decodedToken.id || decodedToken.sub,
             email: decodedToken.email,
             username: decodedToken.username,
             roles: decodedToken.roles,
             status: status,
             photoUrl: decodedToken.photoUrl
           }));*/
          this.userService.updateCurrentUser({
            id: decodedToken.id || decodedToken.sub,
            email: decodedToken.email,
            username: decodedToken.username,
            roles: decodedToken.roles,
            status: status,
            photoUrl: decodedToken?.photoUrl || "user-dummy-img.jpg"
          }
          )
          localStorage.setItem('toast', 'true');

          // Redirection selon statut et rôle
          if (decodedToken.etat !== false) {
            if (this.authenticationService.isAdmin()) {
              this.router.navigate(['/dash']);
            } else {
              this.router.navigate(['/client']);
            }
          } else {
            this.router.navigate(['/auth/validation']);
          }
        }
      }, (err) => {
        this.toastrService.warning("Incorrect Email ou mot de passe");
      });
  }
  /**
   * Password Hide/Show
   */
  toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }

  saveRememberMe(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    const email = this.loginForm?.get('email')?.value;

    localStorage.setItem('remembered', checked.toString());
    if (checked) {
      localStorage.setItem('rememberedEmail', email);
    } else {
      localStorage.removeItem('rememberedEmail');
    }
  }
  // load
  loadRememberMe(): string {
    const email = localStorage.getItem('email');
    this.remembered = localStorage.getItem('remembered') === 'true';
    return email || ""
  }


}
