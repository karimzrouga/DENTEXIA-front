import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ContactService } from 'src/app/core/services/Contact.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contactForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService,
    private toastr: ToastrService
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9\s()+-]*$/)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', [Validators.required, Validators.minLength(3)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  sendMessage(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.toastr.error('Veuillez remplir correctement tous les champs.');
      return;
    }

    this.loading = true;
    const formData = this.contactForm.value;

    const contactPayload = {
      source: formData.email,
      tel: formData.phone,
      subject: formData.subject,
      body: formData.message,
      name: formData.name
    };

    this.contactService.sendContactMessage(contactPayload).subscribe({
      next: () => {
        this.toastr.success('Votre message a été envoyé avec succès !');
        this.contactForm.reset();
        this.loading = false;
      },
      error: (err) => {
        this.toastr.error('Erreur lors de l’envoi du message.');
        console.error(err);
        this.loading = false;
      }
    });
  }

  get f() {
    return this.contactForm.controls;
  }
}