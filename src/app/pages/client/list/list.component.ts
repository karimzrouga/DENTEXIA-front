import { TypeCommandeService } from 'src/app/core/services/TypeCommande.service';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ModalDirective } from 'ngx-bootstrap/modal';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { CommandeService } from 'src/app/core/services/commande.service';
import { ToastrService } from 'ngx-toastr';
import { User } from 'src/app/core/models/auth.models';
import { Commande } from 'src/app/core/models/commande.models';
import { Media } from 'src/app/core/models/Media';
import { Type } from 'src/app/core/models/Type.models';
import { Router } from '@angular/router';


@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
})

export class ListComponent {
  // bread crumb items
  breadCrumbItems!: Array<{}>;
  endItem: any
  commandes: any;
  submitted: boolean = false;
  public Editor = ClassicEditor;
  term: any;
  commandeslist: any;
  deleteId: any;
  editedcommandes!: Commande;
  commandesForm!: UntypedFormGroup
  showuploadform: boolean = false
  @ViewChild('deleteRecordModal', { static: false }) deleteRecordModal?: ModalDirective;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  isLoading = false;
  selectedFiles: File[] = [];
  filesdata: Media[] = [];
  deletedfiles: number[] = [];
  commandesDetail!: Commande;
  isDragOver = false;
  user!: User
  typesCommande: Type[] = [];
  selectedType: any = null;
  loadingFile: string | null = null;
  downloadFile: string | null = null;

  constructor(private formBuilder: UntypedFormBuilder,
    public commandeService: CommandeService,
    private toastr: ToastrService, private typeCommandeService: TypeCommandeService, private router: Router) {
  }
  ngOnInit(): void {

    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.user = JSON.parse(storedUser) as User;
    }
    /**
     * BreadCrumb
     */
    this.breadCrumbItems = [
      { label: 'Prothéon', active: true },
      { label: 'commandes', active: true }
    ];

    // Fetch Data
    setTimeout(() => {
      this.findallcommandes();
      this.findalltypes()


    }, 200);

    /**
 * Form Validation
 */
    this.commandesForm = this.formBuilder.group({
      id: ['',],
      description: ['', Validators.required],
      client: ['',],
      ref: ['',],
      status: ['',],
      typeCommande: ['', Validators.required],

    });
  }



  downloadPdf(id: number) {
    this.downloadFile = 'facture';

    this.commandeService.downloadFacture(id).subscribe({
      next: (data: Blob) => {
        const fileURL = window.URL.createObjectURL(data);
        const a = document.createElement('a');
        a.href = fileURL;
        a.download = `facture_${id}.pdf`;
        a.click();
        window.URL.revokeObjectURL(fileURL);
        this.downloadFile = null;
      },
      error: (err) => {
        console.error('Erreur de téléchargement', err);
        this.downloadFile = null;
      }
    });
  }



  //find all
  findalltypes() {
    this.typeCommandeService.getTypes().subscribe((data) => {
      this.typesCommande = data
    });

  }
  findallcommandes() {
    if (this.user) {
      this.commandeService.getCommandesByUser(this.user.id).subscribe((data) => {
        document.getElementById('elmLoader')?.classList.add('d-none');
        this.commandes = data;
        this.commandeslist = data;
        this.commandes = this.commandeslist.slice(0, 10);
        this.commandesDetail = this.commandes[0];
      });
    }

  }

  // Edit 
  editcommandes(id: any) {
    this.filesdata = []
    this.selectedFiles = []
    if (id >= 0 && id < this.commandes.length) {
      this.editedcommandes = this.commandes[id];
      this.showuploadform = !this.showuploadform;
      this.commandesForm.patchValue({
        description: this.editedcommandes.description,
        id: this.editedcommandes.id,
        ref: this.editedcommandes.ref,
        status: this.editedcommandes.status,
        prix: this.editedcommandes.prix
      });
      this.filesdata = this.editedcommandes.files_in
      this.selectedType = this.typesCommande.find(
        (item: Type) => item.id === this.editedcommandes.typeCommande
      );
    } else {
      console.error('Invalid id:', id);
    }


  }


  hideupload() {
    this.showuploadform = false
    this.showuploadform = false
    this.commandesForm.reset()
    this.filesdata = []
    this.selectedFiles = []
    this.findallcommandes()

  }

  removecommandes(id: any) {
    this.deleteId = id;
    this.deleteRecordModal?.show();
  }

  deletecommandes() {
    this.commandeService.deleteCommande(this.deleteId).subscribe(() => {
      this.toastr.success('commande supprimé avec succès', 'Success');

      this.findallcommandes();
      // Handle success if needed
    });
    this.deleteRecordModal?.hide();
  }




  // filterdata
  filterdata() {
    if (this.term) {
      // Convert both the term and data to lowercase for case-insensitive search
      const lowercaseTerm = this.term.toLowerCase();
      this.commandes = this.commandeslist.filter((commandes: any) =>
        commandes.description.toLowerCase().includes(lowercaseTerm) ||
        commandes.ref.toLowerCase().includes(lowercaseTerm)

      );
    } else {
      // If the term is empty, show the first 10 commandes
      this.commandes = this.commandeslist.slice(0, 10);
    }


  }

  pageChanged(event: PageChangedEvent): void {
    const startItem = (event.page - 1) * event.itemsPerPage;
    this.endItem = event.page * event.itemsPerPage;
    this.commandes = this.commandeslist.slice(startItem, this.endItem);
  }





  // view customer detail
  viewcommandes(id: any) {
    this.commandesDetail = this.commandes[id]
  }


  selectStatus(event: any) {
    const value = event.target.value;

    if (value === "") {
      this.commandes = this.commandeslist.slice(0, 10);
    } else {
      this.commandes = this.commandeslist.filter((item: any) => item.status === value);
    }
  }


  selectStructure(event: any) {
    const value = event.target.value;

    if (!value) {
      this.commandes = this.commandeslist.slice(0, 10);
    } else {
      this.commandes = this.commandeslist.filter(
        (commande: any) => commande.structure === value
      );
    }
  }



  onSubmit() {
    this.submitted = true
    if (
      this.commandesForm.invalid ||
      !this.user ||
      (this.selectedFiles.length === 0 && this.filesdata.length === 0) ||
      (this.selectedFiles.length + this.filesdata.length > 3)
    ) {
      return;
    }
    this.isLoading = true

    if (this.commandesForm.get('id')?.value) {
      const commandeDTO = this.commandesForm.value;
      commandeDTO.client = this.user.id
      commandeDTO.type = true
      commandeDTO.deletedfiles = this.deletedfiles
      const formData = new FormData();
      formData.append(
        'commande',
        new Blob([JSON.stringify(commandeDTO)], { type: 'application/json' })
      );
      this.selectedFiles.forEach(file => formData.append('files', file));
      this.commandeService.updateCommande(commandeDTO.id, formData).subscribe({
        next: (response) => {
          this.toastr.success('Commande modifeé avec succès !', 'Succès');
          this.commandesForm.reset();
          this.selectedFiles = [];
          this.isLoading = false;
          this.hideupload()
          this.findallcommandes()
        },
        error: (err) => {
          console.error('Erreur lors de la modification de la commande :', err);
          this.toastr.error('Une erreur est survenue lors de la création.', 'Erreur');
          this.isLoading = false;
        }
      });

    } else {

      const commandeDTO = this.commandesForm.value;
      delete commandeDTO.id
      delete commandeDTO.status
      delete commandeDTO.prix
      commandeDTO.type = true
      commandeDTO.client = this.user.id
      const formData = new FormData();

      formData.append(
        'commande',
        new Blob([JSON.stringify(commandeDTO)], { type: 'application/json' })
      );

      this.selectedFiles.forEach(file => formData.append('files', file));

      this.commandeService.addCommande(formData).subscribe({
        next: (response) => {
          this.toastr.success('Commande créée avec succès !', 'Succès');
          this.commandesForm.reset();
          this.selectedFiles = [];
          this.isLoading = false;
          this.hideupload()
          this.findallcommandes()
        },
        error: (err) => {
          console.error('Erreur lors de la création de la commande :', err);
          this.toastr.error('Une erreur est survenue lors de la création.', 'Erreur');
          this.isLoading = false;
        }
      });
    }
    this.submitted = false
    //this.selectedType = null;
  }
  showupload() {
    this.showuploadform = true
    this.submitted = false;
    this.selectedType = null;
    this.commandesForm.reset();
  }





  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event) {
    if ((this.selectedFiles.length + this.filesdata.length == 3)) {
      this.toastr.warning("Vous pouvez sélectionner jusqu’à 3 fichiers uniquement.");
      return;

    }
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    const files = Array.from(input.files);

    this.selectedFiles = [...this.selectedFiles, ...files];
    input.value = ''; // Reset input
  }
  removeSelectedFile(index: number) {
    this.selectedFiles.splice(index, 1);

  }
  removeFile(index: number) {
    const fileToRemove = this.filesdata[index];

    if (fileToRemove) {
      this.deletedfiles.push(fileToRemove.id)
      this.filesdata.splice(index, 1);

    }

  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver = false;
    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      const files = Array.from(event.dataTransfer.files);
      const newFiles = files.slice(0, 3 - this.selectedFiles.length);
      this.selectedFiles = [...this.selectedFiles, ...newFiles];
      event.dataTransfer.clearData();
    }
  }




  getStatusClass(status: string): string {
    if (!status) return 'badge bg-dark text-white';
    const classes: Record<string, string> = {
      EN_ATTENTE: 'bg-info',
      EN_ATTENTE_PAIEMENT: 'bg-info',
      EN_COURS: 'bg-primary',
      TERMINEE: 'bg-success',
      REFUSEE: 'bg-danger',
      ACCEPTEE: 'bg-purple'
    };
    const statusClass = classes[status];
    return `badge ${statusClass} text-white`;
  }


  getStatusLabel(status: string): string {
    if (!status) return '—';
    const labels: Record<string, string> = {
      EN_ATTENTE: 'En attente',
      EN_ATTENTE_PAIEMENT: 'Paiement',
      EN_COURS: 'En cours',
      TERMINEE: 'Terminée',
      REFUSEE: 'Refusée',
      ACCEPTEE: 'acceptée'
    };

    return labels[status] || '—';
  }

  getStatusIcon(status: string): string {
    if (!status) return 'bi bi-question-circle';
    const icons: Record<string, string> = {
      EN_ATTENTE: 'bi bi-hourglass-split',
      EN_ATTENTE_PAIEMENT: 'bi bi-cash-stack',
      EN_COURS: 'bi bi-gear',
      TERMINEE: 'bi bi-check2-circle',
      REFUSEE: 'bi bi-x-circle',
      ACCEPTEE: 'bi bi-slash-circle'
    };

    return icons[status] || 'bi bi-question-circle';
  }

  isEditable(commande: any): boolean {
    return commande && (commande.status === "EN_ATTENTE" || commande.status === "ACCEPTEE");
  }
  isDelitable(commande: any): boolean {
    return commande && (commande.status === "EN_ATTENTE");

  }

  download(file: Media) {
    if (!file || !this.commandesDetail) {
      return;
    }
    this.loadingFile = file.fileName;

    const fullname = file.fileName + "." + file.fileType;
    this.commandeService.downloadFile(file, this.commandesDetail.id).subscribe({
      next: (data: Blob) => {

        const blob = new Blob([data], { type: 'application/octet-stream' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fullname;
        document.body.appendChild(a);
        a.click();
        a.remove();
        this.loadingFile = null;
      },
      error: (err) => {
        this.loadingFile = null;
        if (err.status === 402) {
          this.toastr.info('Paiement requis pour accéder à ce fichier.', 'Paiement requis');
          this.router.navigate([`/client/payment/${this.commandesDetail.id}`]);
          return;
        }
        this.toastr.warning("Vous n'avez pas le droit de télécharger ce fichier verifier paiement.");

      }
    });
  }


  selectType(type: Type) {
    this.selectedType = type
    this.commandesForm.patchValue({
      typeCommande: type.id
    });
  }






}