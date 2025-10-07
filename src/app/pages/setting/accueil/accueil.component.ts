import { Media } from './../../../core/models/Media';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ModalDirective } from 'ngx-bootstrap/modal';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { ToastrService } from 'ngx-toastr';
import { ArticleService } from 'src/app/core/services/article.service';
import { Section } from 'src/app/core/models/Section';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { Article } from 'src/app/core/models/Article';
import { add } from 'lodash';

@Component({
  selector: 'app-accueil',
  templateUrl: './accueil.component.html',
  styleUrls: ['./accueil.component.scss']
})
export class AccueilComponent {
  // bread crumb items
  breadCrumbItems!: Array<{}>;
  endItem: any
  articles: any[] = [];
  articleslist: any[] = [];
  editedarticles!: any;
  articlesDetail: any;
  produitArticle!: Article

  //from
  articlesForm!: UntypedFormGroup;
  IntroForm!: UntypedFormGroup;
  ProduitForm!: UntypedFormGroup;
  DesginForm!: UntypedFormGroup;


  submitted: boolean = false;
  public Editor = ClassicEditor;
  term: any;
  deleteId: any;
  @ViewChild('showModal', { static: false }) showModal?: ModalDirective;
  @ViewChild('deleteRecordModal', { static: false }) deleteRecordModal?: ModalDirective;
  @ViewChild('deleteImageModal', { static: false }) deleteImageModal?: ModalDirective;
  sectionValues = Object.values(Section);
  isIntroductionEditMode = false;
  isProduitEditMode = false;
  images: string[] = [];
  placeholder = 'assets/landing/image3.jpg';
  files: File[] = []
  Intropreview: any
  previewUrl: string | ArrayBuffer | null = null;
  newMediaPreview: string[] = [];


  constructor(
    private fb: UntypedFormBuilder,
    private articleService: ArticleService,
    private toastr: ToastrService,
    private sanitizer: DomSanitizer
  ) { }


  ngOnInit(): void {
    /**
     * BreadCrumb
     */
    this.breadCrumbItems = [
      { label: 'Acceuil', active: true },
      { label: 'section', active: true }
    ];

    // Fetch Data
    setTimeout(() => {
      this.findallarticles();


    }, 200);

    /**
 * Form Validation
 */

    this.initForms();
  }

  private initForms() {
    const requiredFields = {
      id: [''],
      titre: ['', Validators.required],
      soustitre: ['', Validators.required],
      description: ['', Validators.required],
      type: [''],
      media: []
    };
    this.IntroForm = this.fb.group(requiredFields);
    this.ProduitForm = this.fb.group({ ...requiredFields });
    this.articlesForm = this.fb.group({ ...requiredFields });
  }
  // Get all articles
  findallarticles() {
    this.articleService.getArticlesHome().subscribe((data) => {
      this.articles = data;
      //load introduction
      const introArticle = this.articles.find(
        item => item.type === Section.ACCUEIL_SECTION1
      );
      this.loadIntroduction(introArticle);

      //load produit


      this.produitArticle = this.articles.find(
        item => item.type === Section.ACCUEIL_SECTION2
      );


      if (this.produitArticle) {
        this.ProduitForm.patchValue(this.produitArticle);
      }
      this.articleslist = data.filter(item => item.type === Section.ACCUEIL_SECTION3);
      this.articles = data.filter(item => item.type === Section.ACCUEIL_SECTION3).slice(0, 10);
      this.articlesDetail = this.articles[0];

      document.getElementById('elmLoader')?.classList.add('d-none');
    });
  }

  loadIntroduction(data: any) {

    if (data) {
      this.IntroForm.patchValue(data);
    }
    const mediaArray = data?.media
    this.Intropreview = mediaArray?.length > 0
      ? 'assets/landing/' + mediaArray[0]
      : 'assets/landing/image.jpg';
  }


  base64ToBlob(base64: string, type: string): Blob {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type });
  }


  // introduction

  // update 
  updateintroduction() {
    this.submitted = true;

    if (this.IntroForm.valid) {
      const articleId = this.IntroForm.get('id')?.value;

      if (articleId) {
        const articleDTO = this.IntroForm.value;
        const formData = new FormData();
        formData.append('article', new Blob([JSON.stringify(articleDTO)], { type: 'application/json' }));
        this.files.forEach(file => formData.append('mediaFiles', file));
        // Appel au service
        this.articleService.updateArticle(articleId, formData).subscribe({
          next: (response) => {
            this.toastr.success('Mise à jour de l\'article avec succès', 'Success');
            this.submitted = false;
            this.loadIntroduction(response);

          },
          error: (err) => {
            this.toastr.error('Erreur lors de la mise à jour', 'Error');
            console.error(err);
            this.submitted = false;
          }
        });
      }
    }
    this.files = []
    this.EditIntroduction(false);
  }


  /********************************************* */





  // nos produit

  // update 
  updateproduit() {

    this.submitted = true;
    if (this.ProduitForm.valid) {
      if (this.ProduitForm.get('id')?.value) {
        const updatedData = this.ProduitForm.value;
        delete updatedData.media
        const formData = new FormData();
        formData.append('article', new Blob([JSON.stringify(updatedData)], { type: 'application/json' }));
        this.files.forEach(file => formData.append('mediaFiles', file));
        this.articleService.updateArticle(updatedData.id, formData).subscribe((response) => {
          this.toastr.success('Mise a jour article aves succès', 'Success');
          this.submitted = false;
          this.findallarticles();
        });
      }
    }
    this.EditProduit(false);
    this.files = []
    this.newMediaPreview = []

  }
  //remove image at index
  ConfirmremoveImage(index: number) {
    this.deleteImageModal?.show()
    this.deleteId = index;
  }


  removeImage() {

    const media = this.produitArticle.media[this.deleteId];
    if (media) {
      this.articleService.deleteImage(media, this.produitArticle.id).subscribe({
        next: () => {
          this.produitArticle.media.splice(this.deleteId, 1);
          this.toastr.success('Image supprimée avec succès', 'Succès');
        },
        error: (err: any) => {
          console.error("Erreur suppression image", err);
          this.toastr.error('La suppression a échoué', 'Erreur');
        }
      });
    }
    else {
      this.produitArticle.media.splice(this.deleteId, 1);

    }
    this.deleteImageModal?.hide();

  }


  removeNewImage(index: number) {
    this.files.splice(index, 1);
    this.newMediaPreview.splice(index, 1);
  }
  addImage(event: any) {
    const file = event.target.files[0];
    this.validatefile(file)
    if (file && (this.files.length + this.newMediaPreview.length) < 7) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.files.push(file)
        this.newMediaPreview.push(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }


  getImageSrc(media: any): string {
    return `data:${media.fileType};base64,${media.data}`;
  }





  //Design Dentaire

  saveArticle() {
    this.EditIntroduction(false);
    this.EditProduit(false)
    this.submitted = true;
    if (this.IntroForm.valid) {
      const articleId = this.articlesForm.get('id')?.value;
      const articleDTO = this.articlesForm.value;
      if (articleId) {
        const formData = new FormData();
        formData.append('article', new Blob([JSON.stringify(articleDTO)], { type: 'application/json' }));
        this.files.forEach(file => formData.append('mediaFiles', file));
        this.articleService.updateArticle(articleId, formData).subscribe({
          next: (response) => {
            this.toastr.success('Mise à jour de l\'article avec succès', 'Success');
            this.submitted = false;
            this.articlesDetail = response
            // Mettre à jour l'article dans articleslist
            const indexList = this.articleslist.findIndex(a => a.id === articleId);
            if (indexList !== -1) {
              this.articleslist[indexList] = response;
            }

            // Mettre à jour l'article dans articles
            const indexArticles = this.articles.findIndex(a => a.id === articleId);
            if (indexArticles !== -1) {
              this.articles[indexArticles] = response;
            }
          },
          error: (err) => {
            this.toastr.error('Erreur lors de la mise à jour', 'Error');
            console.error(err);
            this.submitted = false;
          }
        });
      } else {
        delete articleDTO.id
        articleDTO.type = Section.ACCUEIL_SECTION3
        const formData = new FormData();
        formData.append('article', new Blob([JSON.stringify(articleDTO)], { type: 'application/json' }));
        this.files.forEach(file => formData.append('mediaFiles', file));
        this.articleService.addArticle(formData).subscribe({
          next: (response) => {
            this.toastr.success('Mise à jour de l\'article avec succès', 'Success');
            this.submitted = false;
            this.findallarticles();

          },
          error: (err) => {
            this.toastr.error('Erreur lors de la mise à jour', 'Error');
            console.error(err);
            this.submitted = false;
          }
        });

      }
      this.files = []
      this.articlesForm.reset()
      this.showModal?.hide()
    }
  }




  // updateIntroduction

  slickChange(event: any) {
    const swiper = document.querySelectorAll('.swiperlist')
  }



  // Edit  article
  editarticles(id: number) {
    if (id >= 0 && id < this.articles.length) {
      this.editedarticles = this.articles[id];
      this.showModal?.show();
      const modaltitle = document.querySelector('.modal-title') as HTMLElement;
      modaltitle.innerHTML = 'Edit Article';
      const modalbtn = document.getElementById('add-btn') as HTMLElement;
      modalbtn.innerHTML = 'Update';
      this.articlesForm.patchValue({
        id: this.editedarticles.id,
        titre: this.editedarticles.titre,
        soustitre: this.editedarticles.soustitre,
        description: this.editedarticles.description,
        type: this.editedarticles.type,
      });

    } else {
      console.error('Invalid id:', id);
    }
  }


  removearticles(id: any) {
    this.deleteId = id;
    this.deleteRecordModal?.show();
  }

  deletearticles() {
    this.articleService.deleteArticle(this.deleteId).subscribe(() => {
      this.toastr.success('Article supprimé avec succès', 'Success');
      this.findallarticles();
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
    console.log("articlesDetail", this.articlesDetail)
  }

  EditIntroduction(value: boolean) {
    this.isIntroductionEditMode = value;

  }
  EditProduit(value: boolean) {
    this.isProduitEditMode = value;
  }






  onFileSelected(event: Event, target: 'intro' | 'des', index?: number): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.validatefile(file)
    const reader = new FileReader();
    this.files = [file];

    reader.onload = (e: any) => {
      if (target == "intro") {
        this.Intropreview = e.target.result;

      }
    };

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
}
