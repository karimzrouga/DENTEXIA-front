import { filter } from 'rxjs/operators';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

import { DecimalPipe } from '@angular/common';
import { ModalDirective } from 'ngx-bootstrap/modal';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';


import { PageChangedEvent } from 'ngx-bootstrap/pagination';

import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { ClientService } from 'src/app/core/services/client.service';
import { User } from 'src/app/core/models/auth.models';

@Component({
  selector: 'app-client',
  templateUrl: './client.component.html',
  styleUrls: ['./client.component.scss']
})
export class ClientComponent {
  // bread crumb items
  breadCrumbItems!: Array<{}>;
  endItem: any
  clients: any;
  clientsForm!: UntypedFormGroup;
  submitted: boolean = false;
  public Editor = ClassicEditor;
  term: any;
  clientslist: any;
  deleteId: any;
  editedclients: any;


  @ViewChild('showModal', { static: false }) showModal?: ModalDirective;
  @ViewChild('deleteRecordModal', { static: false }) deleteRecordModal?: ModalDirective;
  @ViewChild('confirmStatusModal', { static: false }) confirmStatusModal?: ModalDirective;

  clientsDetail: any;


  constructor(private http: HttpClient, private formBuilder: UntypedFormBuilder,
    public clientService: ClientService, private toastr: ToastrService) {
  }

  ngOnInit(): void {
    /**
     * BreadCrumb
     */
    this.breadCrumbItems = [
      { label: 'Prothéon', active: true },
      { label: 'Clients', active: true }
    ];

    // Fetch Data
    setTimeout(() => {
      this.findallclients();


    }, 200);

    /**
 * Form Validation
 */
    this.clientsForm = this.formBuilder.group({
      id: ['',],
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', Validators.required],
      structure: ['', Validators.required],
      adresse: ['', Validators.required],
      complementAdresse: ['',],
      codepostal: ['', Validators.required],
      etat: ['', Validators.required],
      ville: ['', Validators.required],
      pays: ['', Validators.required],
    });
  }
  //find all
  findallclients() {
    this.clientService.getClients().subscribe((data) => {
      console.log("clients", data)
      this.clients = data;
      this.clientslist = data;
      this.clients = this.clientslist.slice(0, 10);
      this.clientsDetail = this.clients[0];
      document.getElementById('elmLoader')?.classList.add('d-none');


    });
  }

  // Edit 
  editclients(id: number) {
    if (id < 0 || id >= this.clients.length) {
      console.error('Invalid id:', id);
      return;
    }

    this.editedclients = this.clients[id];
    this.showModal?.show();

    const adresse = this.editedclients.adresse ?? {};

    this.clientsForm.patchValue({
      ...this.editedclients,
      adresse: adresse.adresse ?? '',
      complementAdresse: adresse.complementAdresse ?? '',
      codepostal: adresse.codepostal ?? '',
      ville: adresse.ville ?? '',
      pays: adresse.pays ?? ''
    });
  }
  handleaccount(id: number) {
    this.editedclients = this.clients.find((item: User) => item.id === id);
    if (!this.editedclients) {
      return;
    }
    this.confirmStatusModal?.show();
  }
  toggleEtat() {

    const newEtat = !this.editedclients.etat;
    this.clientService.updateEtat(this.editedclients.id, newEtat).subscribe({
      next: msg => {
        this.findallclients()
        this.toastr.success(
          newEtat ? 'Le compte a été activé avec succès.' : 'Le compte a été désactivé avec succès.',
          'Succès'
        );
      },
      error: () => {
        this.toastr.error('Une erreur est survenue lors de la mise à jour du compte.', 'Erreur');
      }
    });
    this.confirmStatusModal?.hide()
  }


  // Add 
  saveclients() {
    console.log(this.clientsForm.value)
    this.submitted = true;
    if (this.clientsForm.valid) {
      if (this.clientsForm.get('id')?.value) {
        const formValue = this.clientsForm.value;
        const updatedData = {
          ...formValue,
          adresse: {
            adresse: formValue.adresse,
            complementAdresse: formValue.complementAdresse,
            ville: formValue.ville,
            codepostal: formValue.codepostal,
            pays: formValue.pays,
          }
        };

        delete updatedData.complementAdresse;
        delete updatedData.ville;
        delete updatedData.codepostal;
        delete updatedData.pays;
        this.clientService.updateClient(updatedData.id, updatedData).subscribe((response) => {

          this.toastr.success('mise a jour client aves succès', 'Success');

          this.submitted = false;
          this.findallclients();

        });
      }
      setTimeout(() => {
        this.clientsForm.reset();
      }, 1000);
      this.showModal?.hide()
    }

  }


  hideform() {
    this.clientsForm.reset()
    this.showModal?.hide()
  }

  removeclients(id: any) {
    this.deleteId = id;
    this.deleteRecordModal?.show();
  }

  deleteclients() {
    this.clientService.deleteClient(this.deleteId).subscribe(() => {
      this.toastr.success('client supprimé avec succès', 'Success');

      this.findallclients();
      // Handle success if needed
    });
    this.deleteRecordModal?.hide();
  }

  openModal() {
    var modaltitle = document.querySelector('.modal-title') as HTMLAreaElement
    modaltitle.innerHTML = 'add clients'
    var modalbtn = document.getElementById('add-btn') as HTMLAreaElement
    modalbtn.innerHTML = 'add'
    this.submitted = false;
    this.clientsForm.reset();
  }


  // filterdata
  filterdata() {
    if (this.term) {
      // Convert both the term and data to lowercase for case-insensitive search
      const lowercaseTerm = this.term.toLowerCase();
      this.clients = this.clientslist.filter((clients: any) =>
        clients.nom.toLowerCase().includes(lowercaseTerm) ||
        clients.prenom.toLowerCase().includes(lowercaseTerm) ||
        clients.email.toLowerCase().includes(lowercaseTerm)
      );
    } else {
      // If the term is empty, show the first 10 clients
      this.clients = this.clientslist.slice(0, 10);
    }


  }

  pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    this.endItem = event.page * event.itemsPerPage;
    this.clients = this.clientslist.slice(startItem, this.endItem);
  }





  // view customer detail
  viewclients(id: any) {
    this.clientsDetail = this.clients[id]
  }


  selectStatus(event: any) {
    const value = event.target.value;

    if (value === "") {
      this.clients = this.clientslist.slice(0, 10);
    } else {
      const etat = value === "true";
      this.clients = this.clientslist.filter((item: any) => item.etat === etat);
    }
  }


  selectStructure(event: any) {
    const value = event.target.value;

    if (!value) {
      this.clients = this.clientslist.slice(0, 10);
    } else {
      this.clients = this.clientslist.filter(
        (client: any) => client.structure === value
      );
    }
  }
}