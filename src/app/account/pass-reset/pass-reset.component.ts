import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { AuthenticationService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-pass-reset',
  templateUrl: './pass-reset.component.html',
  styleUrls: ['./pass-reset.component.scss']
})
export class PassResetComponent implements OnInit {

  step = 1; // 1 = email, 2 = OTP, 3 = new password
  forgotPasswordForm!: FormGroup;
  otpForm!: FormGroup;
  newPasswordForm!: FormGroup;
  emailValue!: string
  constructor(
    private fb: FormBuilder,
    private authService: AuthenticationService,
    private toastr: ToastrService, private router: Router
  ) { }

  ngOnInit(): void {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });

    this.otpForm = this.fb.group({
      otp: ['', Validators.required]
    });

    this.newPasswordForm = this.fb.group({
      password: ['', [Validators.required,
      Validators.minLength(6),
      Validators.maxLength(40),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,40}$/)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatch });

  }

  get email() { return this.forgotPasswordForm.get('email')!; }
  get otp() { return this.otpForm.get('otp')!; }
  get password() { return this.newPasswordForm.get('password')!; }
  get confirmPassword() { return this.newPasswordForm.get('confirmPassword')!; }

  // Step 1: envoyer OTP
  onSubmitEmail() {
    if (this.forgotPasswordForm.invalid) return;
    this.emailValue = this.email.value;
    this.authService.resetPassword(this.emailValue).subscribe({
      next: () => {
        this.toastr.success('Code  envoyé à votre adresse e-mail.', 'Succès');
        this.step = 2;
      },
      error: (err) => {
        this.toastr.error(err.error.message || "Email non utilisé.", 'Erreur');
      }
    });
  }

  // Step 2: vérifier OTP
  onSubmitOTP() {
    if (this.otpForm.invalid) return;
    const otpValue = this.otp.value;
    this.authService.verifyOTP(otpValue, this.emailValue).subscribe({
      next: () => {
        this.step = 3;
      },
      error: (err) => {
        this.toastr.error(err.error.message || "Code  invalide.", 'Erreur');
      }
    });
  }

  // Step 3: réinitialiser mot de passe
  get f(): { [key: string]: AbstractControl } {
    return this.newPasswordForm.controls;
  }
  passwordsMatch(group: FormGroup) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { mismatch: true };
  }
  onSubmitNewPassword() {
    if (this.newPasswordForm.invalid) return;
/*
    if (this.password.value !== this.confirmPassword.value) {
      this.toastr.error("Les mots de passe ne correspondent pas.", "Erreur");
      return;
    }*/

    const password = this.password.value;
    const code = this.otp.value;

    this.authService.updatePassword(this.emailValue, password, code).subscribe({
      next: () => {
        this.toastr.success('Mot de passe réinitialisé avec succès.', 'Succès');
        this.step = 1;
        this.forgotPasswordForm.reset();
        this.otpForm.reset();
        this.newPasswordForm.reset();
        this.emailValue = ""
        this.router.navigate(["/auth/login"]);

      },
      error: (err) => {
        this.toastr.error(err.error.message || "Impossible de réinitialiser le mot de passe.", "Erreur");
      }
    });
  }
}
