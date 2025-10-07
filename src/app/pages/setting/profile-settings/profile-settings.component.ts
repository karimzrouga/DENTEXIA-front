import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { ToastrService } from 'ngx-toastr';
import { User } from 'src/app/core/models/auth.models';
import { UserProfileService } from 'src/app/core/services/profile.service';



@Component({
  selector: 'app-profile-settings',
  templateUrl: './profile-settings.component.html',
  styleUrls: ['./profile-settings.component.scss'],
  providers: [DatePipe]  // Add DatePipe here

})

// Profile Setting component
export class ProfileSettingsComponent {

  // bread crumb items
  breadCrumbItems!: Array<{}>;
  fieldTextType!: boolean;
  fieldTextType1!: boolean;
  fieldTextType2!: boolean;
  bsConfig?: Partial<BsDatepickerConfig>;
  EducationForm!: UntypedFormGroup;
  currentTab = 'personalDetails';
  user !: User
  profile!: User
  profileForm!: FormGroup;
  passwordForm!: FormGroup;
  constructor(private ProfileService: UserProfileService, private fb: FormBuilder, private datePipe: DatePipe
    , private toastr: ToastrService
  ) {

    this.profileForm = this.fb.group({
      id: ['', Validators.required],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', Validators.required],
      structure: ['', Validators.required],
      adresse: ['', Validators.required],
      complementAdresse: ['',],
      codepostal: ['', Validators.required],
      ville: ['', Validators.required],
      pays: ['', Validators.required],
    });

    this.passwordForm = this.fb.group({
      oldPassword: ['', [Validators.required,]],
      newPassword: ['', [Validators.required,]],
      confirmPassword: ['', [Validators.required]]
    });
  }


  onSubmitProfile() {
    if (this.profileForm.valid) {
      this.profile = this.profileForm.value
      this.ProfileService.updateProfile(this.profile, this.profile.id).subscribe(
        data => {
          this.profile = data;
          this.toastr.success('Profile updated successfully!', 'Success');
        },
        error => {
          this.toastr.error('Failed to update profile. Please try again.', 'Error');
        }
      );
    } else {
      this.toastr.warning('Please fill in all required fields.', 'Validation Warning');
    }
  }

  onSubmitPassword() {
    if (this.passwordForm.valid) {
      const oldPassword = this.passwordForm.get('oldPassword')?.value;
      const newPassword = this.passwordForm.get('newPassword')?.value;
      const confirmPassword = this.passwordForm.get('confirmPassword')?.value;
      if (newPassword !== confirmPassword) {
        this.toastr.error('New password and confirmation password do not match.', 'Error');
        return;
      }
      this.ProfileService.updatePassword(oldPassword, newPassword, this.profile.id).subscribe(
        data => {

          this.toastr.success('Profile updated successfully!', 'Success');
        },
        error => {
          this.toastr.error('Failed to update Password. Please try again.', 'Error');
        }
      );
    } else {
      this.toastr.warning('Please fill in all required fields.', 'Validation Warning');
    }
  }

  ngOnInit(): void {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      this.user = JSON.parse(userData) as User;

      this.ProfileService.getProfile(this.user.id).subscribe(data => {
        this.profile = data
        this.profileForm.patchValue({
          id: this.profile.id,
          nom: this.profile.nom,
          prenom: this.profile.prenom,
          email: this.profile.email,
          telephone: this.profile.telephone,
          structure: this.profile.structure,
          adresse: this.profile?.adresse?.adresse,
          pays: this.profile?.adresse?.pays,
          codepostal: this.profile?.adresse?.codepostal,
          ville: this.profile?.adresse?.ville,
          complementAdresse: this.profile?.adresse?.complementAdresse

        });
      })

      this.breadCrumbItems = [
        { label: 'Pages', active: true },
        { label: 'Profile Settings', active: true }
      ];
    }
  }

  /**
  * Default Select2
  */
  selectedAccount = 'This is a placeholder';


  // Change Tab Content
  changeTab(tab: string) {
    this.currentTab = tab;
  }




  /**
  * Password Hide/Show
  */
  toggleFieldTextType() {
    this.fieldTextType = !this.fieldTextType;
  }
  toggleFieldTextType1() {
    this.fieldTextType1 = !this.fieldTextType1
  }
  toggleFieldTextType2() {
    this.fieldTextType2 = !this.fieldTextType2;
  }


}