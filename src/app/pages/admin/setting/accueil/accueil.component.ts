import { Component, ElementRef, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ModalDirective } from 'ngx-bootstrap/modal';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { ToastrService } from 'ngx-toastr';
import { ArticleService } from 'src/app/core/services/article.service';
import { Section } from 'src/app/core/models/Section';
import { DomSanitizer } from '@angular/platform-browser';
import { Article } from 'src/app/core/models/Article';

@Component({
  selector: 'app-accueil',
  templateUrl: './accueil.component.html',
  styleUrls: ['./accueil.component.scss']
})
export class AccueilComponent {
  // ===============================
  // Déclaration des variables
  // ===============================

  // Fil d’Ariane
  breadCrumbItems!: Array<{}>;
  endItem: any;
  // Listes d’articles et article sélectionné
  articles: any[] = [];
  articleslist: any[] = [];
  editedarticles!: any;
  articlesDetail: any;
  produitArticle!: Article

  // Groupes de formulaires pour chaque section

  articlesForm!: UntypedFormGroup;
  IntroForm!: UntypedFormGroup;
  ProduitForm!: UntypedFormGroup;
  DesginForm!: UntypedFormGroup;

  // État global du formulaire

  submitted: boolean = false;
  // Instance de l’éditeur CKEditor

  public Editor = ClassicEditor;
  // Champs pour recherche, suppression 
  term: any;
  deleteId: any;
  // Références vers les modales HTML 
  @ViewChild('showModal', { static: false }) showModal?: ModalDirective;
  @ViewChild('deleteRecordModal', { static: false }) deleteRecordModal?: ModalDirective;
  @ViewChild('deleteImageModal', { static: false }) deleteImageModal?: ModalDirective;
  // Données 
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
      { label: 'Dentexia', active: true },
      { label: 'Acceuil', active: true }
    ];

    // Chargement  des articles

    setTimeout(() => {
      this.findallarticles();


    }, 200);

    // Initialisation des formulaires 

    this.initForms();
  }
  // ===============================
  // Initialisation des formulaires
  // ===============================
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
  // ===============================
  // Récupération de tous les articles
  // ===============================
  findallarticles() {
    this.articleService.getArticlesHome().subscribe((data) => {
      this.articles = data;
      // Chargement de la section "Introduction"
      const introArticle = this.articles.find(
        item => item.type === Section.ACCUEIL_SECTION1
      );
      this.loadIntroduction(introArticle);

      // Chargement de la section "Nos Produits"
      this.produitArticle = this.articles.find(
        item => item.type === Section.ACCUEIL_SECTION2
      );


      if (this.produitArticle) {
        this.ProduitForm.patchValue(this.produitArticle);
      }
      // Chargement de la section "Design Dentaire"

      this.articleslist = data.filter(item => item.type === Section.ACCUEIL_SECTION3);
      this.articles = data.filter(item => item.type === Section.ACCUEIL_SECTION3).slice(0, 10);
      this.articlesDetail = this.articles[0];
      // Masquer le loader
      document.getElementById('elmLoader')?.classList.add('d-none');
    });
  }
  // ===============================
  // Chargement de la section Introduction
  // ===============================
  loadIntroduction(data: any) {

    if (data) {
      this.IntroForm.patchValue(data);
    }
    const mediaArray = data?.media
    this.Intropreview = mediaArray?.length > 0
      ? 'assets/landing/' + mediaArray[0]
      : 'assets/images/placeholder.webp';
  }
  // ===============================
  // Conversion Base64 → Blob
  // ===============================

  base64ToBlob(base64: string, type: string): Blob {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type });
  }


  // ===============================
  //  la section Introduction
  // ===============================



  // upload image
  addImage(event: any) {
    const file = event.target.files[0];
    this.validatefile(file)

    if (file && (this.files?.length + this.newMediaPreview.length) < 12) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.files.push(file)
        this.newMediaPreview.push(e.target.result);
      };
      reader.readAsDataURL(file);
    }
    console.log(this.files?.length)
    console.log(this.newMediaPreview?.length)
    console.log(this.files?.length + this.newMediaPreview.length)
  }
  // show form in edit mode
  EditIntroduction(value: boolean) {
    this.isIntroductionEditMode = value;

  }
  // supprimer image localment

  removeNewImage(index: number) {
    this.files.splice(index, 1);
    this.newMediaPreview.splice(index, 1);
  }
  //  update introduction section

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



  // ===============================
  // Mise à jour section Produits
  // ===============================

  // enable or disable edit mode  

  EditProduit(value: boolean) {
    this.newMediaPreview = []
    this.isProduitEditMode = value;
  }
  // afficher Modal  Suppression d’une image 
  ConfirmremoveImage(index: number) {
    this.deleteImageModal?.show()
    this.deleteId = index;
  }
  // afficher mise a jour article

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





  // ===============================
  // Gestion des articles "Design Dentaire"
  // ===============================


  // afficher modal en add mode
   showAddform() {
    this.articlesForm.reset()
    const modaltitle = document.querySelector('.modal-title') as HTMLElement;
    modaltitle.innerHTML = 'Ajouter Article';
    const modalbtn = document.getElementById('add-btn') as HTMLElement;
    modalbtn.innerHTML = 'Ajouter';
    this.showModal?.show();

  }
  // add  or update artcile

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


  // ===============================
  // Filtrage et pagination
  // ===============================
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


  // ===============================
  // Visualisation, édition et suppression
  // ===============================
  viewarticles(id: any) {
    this.articlesDetail = this.articles[id]
    console.log("articlesDetail", this.articlesDetail)
  }





  // ===============================
  // Gestion des fichiers uploadés (introduction /desgin dentaire)
  // ===============================


  onFileSelected(event: Event, target: 'intro' | 'des', index?: number): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    console.log("fffff")
    if (!file) return;
    console.log("fffff5648fff")
    this.validatefile(file)
    const reader = new FileReader();
    this.files = [file];
    console.log(this.files.length)
    reader.onload = (e: any) => {
      if (target == "intro") {
        this.Intropreview = e.target.result;

      }
    };

    reader.readAsDataURL(file);
  }

  // ===============================
  // Validation du format et taille d’un fichier image
  // ===============================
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


    // ===============================
  // Suppression d’une image produit
  // ===============================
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

  // ===============================
  // Gestion d’ajout/suppression d’images
  // ===============================




  // ===============================
  // Récupération du chemin image (base64)
  // ===============================
  getImageSrc(media: any): string {
    return `data:${media.fileType};base64,${media.data}`;
  }


}
