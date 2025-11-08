import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { ToastrService } from 'ngx-toastr';
import { User } from 'src/app/core/models/auth.models';
import { UserProfileService } from 'src/app/core/services/profile.service';
import { UserService } from 'src/app/core/services/UserService.service';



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
  // Photo
  profilePhotoUrl: string = '';
  previewUrl: string | ArrayBuffer | null = null;
  photoError: string = '';
  file!: File;

  constructor(private ProfileService: UserProfileService, private fb: FormBuilder, private datePipe: DatePipe
    , private toastr: ToastrService, private userService: UserService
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
    if (!this.profileForm.valid) {
      this.toastr.warning('Veuillez remplir tous les champs obligatoires.', 'Avertissement');
      return;
    }
    this.profile = this.profileForm.value;
    const formData = new FormData()
    formData.append(
      'profile',
      new Blob([JSON.stringify(this.profile)], { type: 'application/json' })
    );
    formData.append('file', this.file)

    this.ProfileService.updateProfile(formData, this.profile.id).subscribe(
      (data) => {
        this.profile = data;
        this.updatelocalstorage(data)
        const currentUser = this.userService.currentUser;

        if (currentUser) {
          this.userService.updateCurrentUser({
            ...currentUser,
            username: data.prenom,
            photoUrl: data.photoUrl
          });
        }
        this.toastr.success('Profil mis à jour avec succès !', 'Succès');

      },
      (error) => {
        this.toastr.error('Échec de la mise à jour du profil. Veuillez réessayer.', 'Erreur');
        console.error('Erreur updateProfile:', error);
      }
    );
  }
  updatelocalstorage(updatedProfile: User) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const updatedUser = {
      ...currentUser,
      id: updatedProfile.id,
      username: updatedProfile.prenom,
      email: updatedProfile.email,
      telephone: updatedProfile.telephone,
      adresse: updatedProfile.adresse?.adresse || '',
      ville: updatedProfile.adresse?.ville || '',
      pays: updatedProfile.adresse?.pays || '',
      codepostal: updatedProfile.adresse?.codepostal || '',
      complementAdresse: updatedProfile.adresse?.complementAdresse || '',
      photoUrl: updatedProfile.photoUrl || currentUser.photoUrl || 'assets/users/user-dummy-img.jpg'
    };
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
  }

  onSubmitPassword() {
    if (!this.passwordForm.valid) {
      this.toastr.warning('Veuillez remplir tous les champs obligatoires.', 'Avertissement');
      return;
    }

    const oldPassword = this.passwordForm.get('oldPassword')?.value;
    const newPassword = this.passwordForm.get('newPassword')?.value;
    const confirmPassword = this.passwordForm.get('confirmPassword')?.value;

    if (newPassword !== confirmPassword) {
      this.toastr.error('Le nouveau mot de passe et sa confirmation ne correspondent pas.', 'Erreur');
      return;
    }

    this.ProfileService.updatePassword(oldPassword, newPassword, this.profile.id).subscribe(
      () => {
        this.toastr.success('Mot de passe mis à jour avec succès !', 'Succès');
        // Optionnel : réinitialiser le formulaire après succès
        this.passwordForm.reset();
      },
      (error) => {
        this.toastr.error('Échec de la mise à jour du mot de passe. Veuillez réessayer.', 'Erreur');
        console.error('Erreur updatePassword:', error);
      }
    );
  }


  ngOnInit(): void {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      this.user = JSON.parse(userData) as User;

      this.ProfileService.getProfile(this.user.id).subscribe(data => {
        this.profile = data
        this.profilePhotoUrl = this.profile?.photoUrl || 'user-dummy-img.jpg'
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
          complementAdresse: this.profile?.adresse?.complementAdresse,
        });
      })

      this.breadCrumbItems = [
        { label: 'Prothéon', active: true },
        { label: 'Profil', active: true }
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

  /** Sélection photo */
  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        this.photoError = "Veuillez sélectionner un fichier image valide.";
        return;
      }
      this.photoError = '';
      this.file = file
      const reader = new FileReader();
      reader.onload = e => this.previewUrl = reader.result;
      reader.readAsDataURL(file);
    }
  }

}