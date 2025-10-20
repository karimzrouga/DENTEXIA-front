import { Component, ElementRef, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

import { ModalDirective } from 'ngx-bootstrap/modal';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';


import { PageChangedEvent } from 'ngx-bootstrap/pagination';

import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';
import { Section } from 'src/app/core/models/Section';
import { TypeCommandeService } from 'src/app/core/services/TypeCommande.service';

@Component({
  selector: 'app-typecommande',
  templateUrl: './typecommande.component.html',
  styleUrls: ['./typecommande.component.scss']
})
export class TypecommandeComponent {
  // bread crumb items
  breadCrumbItems!: Array<{}>;
  endItem: any
  types: any;
  typesForm!: UntypedFormGroup;
  submitted: boolean = false;
  public Editor = ClassicEditor;
  term: any;
  typeslist: any;
  deleteId: any;
  editedtypes: any;
  file!: File | null;

  @ViewChild('showModal', { static: false }) showModal?: ModalDirective;
  @ViewChild('deleteRecordModal', { static: false }) deleteRecordModal?: ModalDirective;
  typesDetail: any;

  constructor(private formBuilder: UntypedFormBuilder,
    public typeService: TypeCommandeService,
    private toastr: ToastrService) {
  }

  ngOnInit(): void {
    /**
     * BreadCrumb
     */
    this.breadCrumbItems = [
      { label: 'Commande', active: true },
      { label: 'Types', active: true }
    ];

    // Fetch Data
    setTimeout(() => {
      this.findalltypes();


    }, 200);

    /**
 * Form Validation
 */
    this.typesForm = this.formBuilder.group({
      id: [''],
      titre: ['', Validators.required],
      prix: ['', Validators.required],
      photo: ['',],

    });
  }
  //find all
  findalltypes() {
    this.typeService.getTypes().subscribe((data) => {
      this.types = data;
      this.typeslist = data;
      this.types = this.typeslist.slice(0, 10);
      this.typesDetail = this.types[0];
      document.getElementById('elmLoader')?.classList.add('d-none');


    });
  }

  // Edit 
  edittypes(id: any) {
    if (id >= 0 && id < this.types.length) {
      this.editedtypes = this.types[id];
      const modaltitle = document.querySelector('.modal-title') as HTMLElement;
      modaltitle.innerHTML = 'Modifier Article';
      const modalbtn = document.getElementById('add-btn') as HTMLElement;
      modalbtn.innerHTML = 'Modifier';
      this.showModal?.show();
      this.typesForm.patchValue({
        id: this.editedtypes.id,
        titre: this.editedtypes.titre,
        prix: this.editedtypes.prix,
        photo: this.editedtypes.photo,

      });

    } else {
      console.error('Invalid id:', id);
    }


  }

  // Add 
  savetypes() {
    this.submitted = true;
    if (this.typesForm.valid && this.file != null) {
      const formData = new FormData();

      if (this.typesForm.get('id')?.value) {
        const updatedData = this.typesForm.value;
        formData.append('typecommande', new Blob([JSON.stringify(updatedData)], { type: 'application/json' }));
        if (this.file) {
          formData.append('file', this.file);

        }
        this.typeService.updateType(updatedData.id, formData).subscribe((response) => {
          console.log("data update", response)
          this.toastr.success('mise a jour type aves succès', 'Success');
          this.submitted = false;
          this.findalltypes();
        }, (err) => {
          const errorMsg = err?.error?.message || 'Une erreur est survenue.';
          this.toastr.warning(errorMsg);
        });

      } else {
        const updatedData = this.typesForm.value;
        delete updatedData.id
        formData.append('typecommande', new Blob([JSON.stringify(updatedData)], { type: 'application/json' }));
        if (this.file) {
          formData.append('file', this.file);

        } this.typeService.addType(formData).subscribe((response) => {
          console.log("data update", response)
          this.toastr.success(' type  ajouteé aves succès', 'Success');
          this.submitted = false;
          this.findalltypes();

        }, (err) => {
          const errorMsg = err?.error?.message || 'Une erreur est survenue.';
          this.toastr.warning(errorMsg);
        });
      }
      setTimeout(() => {
        this.typesForm.reset();
      }, 1000);
      this.showModal?.hide()
    }
    this.file = null
  }

  removetypes(id: any) {
    this.deleteId = id;
    this.deleteRecordModal?.show();
  }

  deletetypes() {
    this.typeService.deleteType(this.deleteId).subscribe(() => {
      this.toastr.success('type supprimé avec succès', 'Success');

      this.findalltypes();
      // Handle success if needed
    });
    this.deleteRecordModal?.hide();
  }



  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const reader = new FileReader();
    this.file = file
    reader.readAsDataURL(file);
  }
  // filterdata
  filterdata() {
    if (this.term) {
      // Convert both the term and data to lowercase for case-insensitive search
      const lowercaseTerm = this.term.toLowerCase();
      this.types = this.typeslist.filter((types: any) =>
        types.titre.toLowerCase().includes(lowercaseTerm)
      );
    } else {
      // If the term is empty, show the first 10 types
      this.types = this.typeslist.slice(0, 10);
    }


  }

  pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    this.endItem = event.page * event.itemsPerPage;
    this.types = this.typeslist.slice(startItem, this.endItem);
  }





  // view customer detail
  viewtypes(id: any) {
    this.typesDetail = this.types[id]
  }

  showaddform() {
    this.file = null
    this.submitted = false;
    this.typesForm.reset();
    const modaltitle = document.querySelector('.modal-title') as HTMLElement;
    modaltitle.innerHTML = 'Ajouter Article';
    const modalbtn = document.getElementById('add-btn') as HTMLElement;
    modalbtn.innerHTML = 'Ajouter';
    this.typesForm.reset()
    this.showModal?.show()
  }


}