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

  /** Liste des éléments du fil d’Ariane (breadcrumb) */
  breadCrumbItems!: Array<{}>;

  /** Dernier élément affiché dans la pagination */
  endItem: any;

  /** Liste des articles affichés dans la vue actuelle */
  articles: any;

  /** Formulaire réactif pour la création ou la modification d’un article */
  articlesForm!: UntypedFormGroup;

  /** Indique si le formulaire a été soumis */
  submitted: boolean = false;

  /** Instance de l’éditeur de texte (CKEditor) */
  public Editor = ClassicEditor;

  /** Terme de recherche pour filtrer les articles */
  term: any;

  /** Liste complète des articles (pour filtrage/pagination) */
  articleslist: any;

  /** Identifiant de l’article sélectionné pour suppression */
  deleteId: any;

  /** Article actuellement sélectionné pour modification */
  editedarticles: any;

  /** Liste des fichiers sélectionnés (images) */
  file: File | null = null;
  fileerror: boolean = false
  /** Référence du modal d’ajout/modification d’article */
  @ViewChild('showModal', { static: false }) showModal?: ModalDirective;

  /** Référence du modal de confirmation de suppression */
  @ViewChild('deleteRecordModal', { static: false }) deleteRecordModal?: ModalDirective;

  /** Détails de l’article actuellement consulté */
  articlesDetail: any;

  constructor(
    private formBuilder: UntypedFormBuilder,
    public articleService: ArticleService,
    private toastr: ToastrService
  ) { }

  /**
   * Méthode exécutée à l’initialisation du composant :
   * - Initialise le fil d’Ariane
   * - Crée le formulaire réactif
   * - Charge la liste des articles depuis le service
   */
  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'Dentexia', active: true },
      { label: 'Design dentaire', active: true }
    ];

    // Chargement des articles après un léger délai
    setTimeout(() => this.findallarticles(), 200);

    // Initialisation du formulaire avec validation
    this.articlesForm = this.formBuilder.group({
      id: [''],
      titre: ['', Validators.required],
      description: ['', Validators.required],
      type: [''],
      media: []
    });
  }

  /**
   * Récupère tous les articles depuis le backend
   * et initialise l’affichage avec la première page.
   */
  findallarticles() {
    this.articleService.getArticlesDesgin().subscribe((data) => {
      this.articleslist = data;
      this.articles = this.articleslist.slice(0, 10);
      this.articlesDetail = this.articles[0];
      document.getElementById('elmLoader')?.classList.add('d-none');
    });
  }

  /**
   * Ouvre le modal pour modifier un article existant.
   * @param id Index de l’article sélectionné
   */
  editarticles(id: any) {
    if (id >= 0 && id < this.articles.length) {
      this.editedarticles = this.articles[id];
      this.showModal?.show();
      const modaltitle = document.querySelector('.modal-title') as HTMLElement;
      modaltitle.innerHTML = 'Modifier Article';
      const modalbtn = document.getElementById('add-btn') as HTMLElement;
      modalbtn.innerHTML = 'Modifier';
      // Pré-remplissage du formulaire avec les données existantes
      this.articlesForm.patchValue({
        id: this.editedarticles.id,
        titre: this.editedarticles.titre,
        soustitre: this.editedarticles.soustitre,
        description: this.editedarticles.description,
        type: this.editedarticles.type,
        media: this.editedarticles.media
      });
    } else {
      console.error('Identifiant invalide:', id);
    }
  }

  /**
   * Sauvegarde (ajout ou mise à jour) d’un article.
   */
  savearticles() {
    this.submitted = true;

    if (this.articlesForm.valid) {

      const formData = new FormData();

      //  mise à jour d’un article existant
      if (this.articlesForm.get('id')?.value) {

        const updatedData = this.articlesForm.value;
        updatedData.type = Section.DESIGN_DENTAIRE_SECTION2;
        if (this.file) {
          formData.append('mediaFiles', this.file)

        }
        formData.append('article', new Blob([JSON.stringify(updatedData)], { type: 'application/json' }));
        this.articleService.updateArticle(updatedData.id, formData).subscribe(() => {
          this.toastr.success('Mise à jour effectuée avec succès', 'Succès');
          this.submitted = false;
          this.findallarticles();
        });

        //   ajout d’un nouvel article
      } else {
        if (this.file == null) {
          this.fileerror = true
          return
        }
        const newData = this.articlesForm.value;
        delete newData.id;
        newData.type = Section.DESIGN_DENTAIRE_SECTION2;

        formData.append('article', new Blob([JSON.stringify(newData)], { type: 'application/json' }));
        formData.append('mediaFiles', this.file)

        this.articleService.addArticle(formData).subscribe(() => {
          this.toastr.success('Article ajouté avec succès', 'Succès');
          this.submitted = false;
          this.findallarticles();
        });
      }

      // Réinitialisation du formulaire et fermeture du modal
      setTimeout(() => this.articlesForm.reset(), 1000);
      this.showModal?.hide();

    }
    this.file = null;
  }

  /**
   * Prépare la suppression d’un article
   * en ouvrant la boîte de confirmation.
   * @param id Identifiant de l’article à supprimer
   */
  removearticles(id: any) {
    this.deleteId = id;
    this.deleteRecordModal?.show();
  }

  /**
   * Supprime définitivement l’article sélectionné.
   */
  deletearticles() {
    this.articleService.deleteArticle(this.deleteId).subscribe(() => {
      this.toastr.success('Article supprimé avec succès', 'Succès');
      this.findallarticles();
    });
    this.deleteRecordModal?.hide();
  }

  /**
   * Ouvre le modal en mode “ajout” (formulaire vide).
   */
  openModal() {
    const modaltitle = document.querySelector('.modal-title') as HTMLAreaElement;
    modaltitle.innerHTML = 'Ajouter un article';

    const modalbtn = document.getElementById('add-btn') as HTMLAreaElement;
    modalbtn.innerHTML = 'Ajouter';

    this.submitted = false;
    this.articlesForm.reset();
  }

  /**
   * Gère la sélection d’un fichier image depuis l’entrée HTML.
   * @param event Événement déclenché lors du choix du fichier
   */
  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.validatefile(file);
    this.file = file

    const reader = new FileReader();
    reader.readAsDataURL(file);
  }

  /**
   * Vérifie le type et la taille du fichier sélectionné.
   * @param file Fichier à valider
   */
  validatefile(file: File) {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif'];

    // Vérification du format
    if (!allowedTypes.includes(file.type)) {
      this.toastr.warning('Seules les images PNG, JPG, JPEG et GIF sont autorisées.');
      return;
    }

    // Vérification de la taille maximale (2 Mo)
    const maxSizeInMB = 2;
    const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
    if (file.size > maxSizeInBytes) {
      this.toastr.warning(`La taille maximale autorisée est ${maxSizeInMB} Mo.`);
      return;
    }
  }

  /**
   * Filtre les articles selon le terme de recherche saisi.
   */
  filterdata() {
    if (this.term) {
      const lowercaseTerm = this.term.toLowerCase();
      this.articles = this.articleslist.filter((a: any) =>
        a.titre.toLowerCase().includes(lowercaseTerm) ||
        a.description.toLowerCase().includes(lowercaseTerm)
      );
    } else {
      this.articles = this.articleslist.slice(0, 10);
    }
  }

  /**
   * Gère la pagination lors du changement de page.
   * @param event Événement de pagination
   */
  pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    this.endItem = event.page * event.itemsPerPage;
    this.articles = this.articleslist.slice(startItem, this.endItem);
  }

  /**
   * Affiche les détails d’un article sélectionné.
   * @param id Index de l’article dans la liste actuelle
   */
  viewarticles(id: any) {
    this.articlesDetail = this.articles[id];
  }


  showAddform() {
    this.articlesForm.reset()
    const modaltitle = document.querySelector('.modal-title') as HTMLElement;
    modaltitle.innerHTML = 'Ajouter Article';
    const modalbtn = document.getElementById('add-btn') as HTMLElement;
    modalbtn.innerHTML = 'Ajouter';
    this.showModal?.show();

  }
}
