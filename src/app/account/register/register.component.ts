import { Component } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { first } from 'rxjs/operators';

// Register Auth
import { AuthenticationService } from 'src/app/core/services/auth.service';



@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})

// Register Component
export class RegisterComponent {
  // Login Form
  signupForm!: UntypedFormGroup;
  otpForm!: UntypedFormGroup;

  submitted = false;
  successmsg = false;

  // set the current year
  year: number = new Date().getFullYear();
  otp: boolean = false
  fieldTextType!: boolean;
  config = {
    allowNumbersOnly: true,
    length: 6,
    isPasswordInput: false,
    disableAutoFocus: false,
    placeholder: '',
    inputStyles: {
      'width': '50px',
      'height': '50px'
    }
  };
  authuser: any
  constructor(private formBuilder: UntypedFormBuilder, private router: Router,
    private authenticationService: AuthenticationService,
    private toastrService: ToastrService) { }

  ngOnInit(): void {
    /**
     * Form Validatyion
     */
    this.otpForm = this.formBuilder.group({
      code: ['', [Validators.required,
      Validators.minLength(6),
      Validators.maxLength(6),]],

    });
    this.signupForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      nom: ['', [Validators.required]],
      prenom: ['', [Validators.required]],
      telephone: ['', [Validators.required]],
      structure: ['', [Validators.required]],
      motdepasse: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(40),
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{6,40}$/)

        ]
      ],
    });
  }
  // convenience getter for easy access to form fields
  get f() { return this.signupForm.controls; }

  /**
   * Register submit form
   */
  onSubmit() {
    this.submitted = true;
    if (this.signupForm.invalid) {
      return;
    }
    const data = this.signupForm.value
    this.authuser = this.signupForm.value
    this.authenticationService.verify(data).pipe(first()).subscribe(
      (data: any) => {
        this.successmsg = true;
        if (this.successmsg) {
          this.otp = true

        }
      },
      (error: any) => {
        this.otp = false
        this.authuser = null
        const errorMsg = error?.error?.message || "Invalid Email";
        this.toastrService.warning(errorMsg);
      });

  }

  /**
 * Password Hide/Show
 */
  toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }

  onOtpSubmit() {
    if (this.otpForm.invalid || this.authuser == null) {
      return;
    }
    const data = this.otpForm.value;
    this.authuser.code = data.code;
    this.authenticationService.register(this.authuser).pipe(first()).subscribe(
      (response: any) => {

        if (response) {
          this.router.navigate(['/auth/login']);
        }
      },
      (error: any) => {
        const errorMsg = error?.error?.message || "Invalid Code";
        this.toastrService.warning(errorMsg);
      }
    );
  }

  Renvoyer() {
    if (!this.authuser) {
      return;
    }
    const data = this.signupForm.value
    this.authuser = this.signupForm.value
    this.authenticationService.verify(data).pipe(first()).subscribe(
      (data: any) => {
        this.successmsg = true;
        if (this.successmsg) {
          this.otp = true
          const message = data?.message || "Votre code de vérification a été renvoyé avec succès.";
          this.toastrService.success(message, "Succès", { timeOut: 5000, closeButton: true });

        }
      },
      (error: any) => {
        this.otp = false
        this.authuser = null
        const errorMsg = error?.error?.message || "Impossible de renvoyer le code. Vérifiez votre email.";
        this.toastrService.warning(errorMsg, "Attention", { timeOut: 7000, closeButton: true });
      });
  }
  handleOtpChange(value: string) {
    this.otpForm.get('code')?.setValue(value);

  }
}
