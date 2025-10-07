import { Component, ElementRef, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';

import { ModalDirective } from 'ngx-bootstrap/modal';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';


import { PageChangedEvent } from 'ngx-bootstrap/pagination';

import { ToastrService } from 'ngx-toastr';
import { ArticleService } from 'src/app/core/services/article.service';
import { Section } from 'src/app/core/models/Section';

@Component({
  selector: 'app-desgin',
  templateUrl: './desgin.component.html',
  styleUrls: ['./desgin.component.scss']
})
export class DesginComponent {
  // bread crumb items
  breadCrumbItems!: Array<{}>;
  endItem: any
  articles: any;
  articlesForm!: UntypedFormGroup;
  submitted: boolean = false;
  public Editor = ClassicEditor;
  term: any;
  articleslist: any;
  deleteId: any;
  editedarticles: any;
  files: File[] = []

  @ViewChild('showModal', { static: false }) showModal?: ModalDirective;
  @ViewChild('deleteRecordModal', { static: false }) deleteRecordModal?: ModalDirective;
  articlesDetail: any;

  constructor(private formBuilder: UntypedFormBuilder,
    public articleService: ArticleService,
    private toastr: ToastrService) {
  }

  ngOnInit(): void {
    /**
     * BreadCrumb
     */
    this.breadCrumbItems = [
      { label: 'Paramaitres', active: true },
      { label: 'Design dentaire', active: true }
    ];

    // Fetch Data
    setTimeout(() => {
      this.findallarticles();


    }, 200);

    /**
 * Form Validation
 */
    this.articlesForm = this.formBuilder.group({
      id: [''],
      titre: ['', Validators.required],
      description: ['', Validators.required],
      type: [''],
      media: []
    });
  }
  //find all
  findallarticles() {
    this.articleService.getArticlesDesgin().subscribe((data) => {
      this.articles = data;
      this.articleslist = data;
      this.articles = this.articleslist.slice(0, 10);
      this.articlesDetail = this.articles[0];
      document.getElementById('elmLoader')?.classList.add('d-none');


    });
  }

  // Edit 
  editarticles(id: any) {
    if (id >= 0 && id < this.articles.length) {
      this.editedarticles = this.articles[id];
      this.showModal?.show();
      this.articlesForm.patchValue({
        id: this.editedarticles.id,
        titre: this.editedarticles.titre,
        soustitre: this.editedarticles.soustitre,
        description: this.editedarticles.description,
        type: this.editedarticles.type,
        media: this.editedarticles.media
      });

    } else {
      console.error('Invalid id:', id);
    }


  }

  // Add 
  savearticles() {
    this.submitted = true;
    if (this.articlesForm.valid) {
      const formData = new FormData();

      if (this.articlesForm.get('id')?.value) {
        const updatedData = this.articlesForm.value;
        updatedData.type = Section.DESIGN_DENTAIRE_SECTION2
        formData.append('article', new Blob([JSON.stringify(updatedData)], { type: 'application/json' }));
        this.files.forEach(file => formData.append('mediaFiles', file));
        this.articleService.updateArticle(updatedData.id, formData).subscribe((response) => {
          console.log("data update", response)
          this.toastr.success('mise a jour article aves succès', 'Success');
          this.submitted = false;
          this.findallarticles();

        });
      } else {
        const updatedData = this.articlesForm.value;
        delete updatedData.id
        updatedData.type = Section.DESIGN_DENTAIRE_SECTION2
        formData.append('article', new Blob([JSON.stringify(updatedData)], { type: 'application/json' }));
        this.files.forEach(file => formData.append('mediaFiles', file));
        this.articleService.addArticle(formData).subscribe((response) => {
          console.log("data update", response)
          this.toastr.success(' article  ajouteé aves succès', 'Success');
          this.submitted = false;
          this.findallarticles();

        });
      }
      setTimeout(() => {
        this.articlesForm.reset();
      }, 1000);
      this.showModal?.hide()
    }
    this.files = []
  }

  removearticles(id: any) {
    this.deleteId = id;
    this.deleteRecordModal?.show();
  }

  deletearticles() {
    this.articleService.deleteArticle(this.deleteId).subscribe(() => {
      this.toastr.success('article supprimé avec succès', 'Success');

      this.findallarticles();
      // Handle success if needed
    });
    this.deleteRecordModal?.hide();
  }

  openModal() {
    var modaltitle = document.querySelector('.modal-title') as HTMLAreaElement
    modaltitle.innerHTML = 'add articles'
    var modalbtn = document.getElementById('add-btn') as HTMLAreaElement
    modalbtn.innerHTML = 'add'
    this.submitted = false;
    this.articlesForm.reset();
  }

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.validatefile(file)
    const reader = new FileReader();
    this.files = [file];
    reader.readAsDataURL(file);
  }
  
  validatefile(file: File) {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      this.toastr.warning('Seules les images PNG, JPG, JPEG et GIF sont autorisées.');
      return;
    }

    const maxSizeInMB = 2;
    const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
    if (file.size > maxSizeInBytes) {
      this.toastr.warning(`La taille maximale autorisée est ${maxSizeInMB} Mo.`);
      return;
    }
  }


  // filterdata
  filterdata() {
    if (this.term) {
      // Convert both the term and data to lowercase for case-insensitive search
      const lowercaseTerm = this.term.toLowerCase();
      this.articles = this.articleslist.filter((articles: any) =>
        articles.titre.toLowerCase().includes(lowercaseTerm) ||
        articles.description.toLowerCase().includes(lowercaseTerm)
      );
    } else {
      // If the term is empty, show the first 10 articles
      this.articles = this.articleslist.slice(0, 10);
    }


  }

  pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    this.endItem = event.page * event.itemsPerPage;
    this.articles = this.articleslist.slice(startItem, this.endItem);
  }





  // view customer detail
  viewarticles(id: any) {
    this.articlesDetail = this.articles[id]
  }
}