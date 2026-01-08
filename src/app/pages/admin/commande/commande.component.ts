import { TypeCommandeService } from 'src/app/core/services/TypeCommande.service';


import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ModalDirective } from 'ngx-bootstrap/modal';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { User } from 'src/app/core/models/auth.models';
import { Commande } from 'src/app/core/models/commande.models';
import { Media } from 'src/app/core/models/Media';

import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { CommandeService } from 'src/app/core/services/commande.service';
import { Type } from 'src/app/core/models/Type.models';


@Component({
  selector: 'app-commande',
  templateUrl: './commande.component.html',
  styleUrls: ['./commande.component.scss']
})
export class CommandeComponent {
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
  @ViewChild('AccepteRecordModal', { static: false }) AccepteRecordModal?: ModalDirective;
  @ViewChild('RejectRecordModal', { static: false }) RejectRecordModal?: ModalDirective;
  @ViewChild('PendingRecordModal', { static: false }) PendingRecordModal?: ModalDirective;
  @ViewChild('PendingPaymentModal', { static: false }) PendingPaymentModal?: ModalDirective;
  @ViewChild('AttenyPaymentModal', { static: false }) AttenyPaymentModal?: ModalDirective;
  loadingFile: string | null = null;


  isLoading = false;
  selectedFiles: File[] = [];
  filesdata: Media[] = [];
  deletedfiles: number[] = [];
  commandesDetail!: Commande;
  isDragOver = false;
  typescommande: Type[] = [];
    downloadFile: string | null = null;

  constructor(private formBuilder: UntypedFormBuilder,
    public commandeService: CommandeService,
    private toastr: ToastrService, private typeCommandeService: TypeCommandeService) {
  }

  ngOnInit(): void {

    /**
     * BreadCrumb
     */
    this.breadCrumbItems = [
      { label: 'Prothéon', active: true },
      { label: 'Commandes', active: true }
    ];

    // Fetch Data
    setTimeout(() => {
      this.findallcommandes();
      this.findalltypes();


    }, 200);

    /**
 * Form Validation
 */
    this.commandesForm = this.formBuilder.group({
      id: ['',],
      description: [],
      client: ['',],
      ref: ['',],
      status: ['',],
      prix: ['',],
      typeCommande: ['',],
    });
  }
  //find all
  findalltypes() {
    this.typeCommandeService.getTypes().subscribe((data) => {

      this.typescommande = data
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



  findallcommandes() {

    this.commandeService.getCommandes().subscribe((data) => {
      document.getElementById('elmLoader')?.classList.add('d-none');
      this.commandes = data;
      this.commandeslist = data;
      this.commandes = this.commandeslist.slice(0, 10);
      this.commandesDetail = this.commandes[0];
    });

  }

  // Edit 
  editcommandes(data: Commande) {
    this.filesdata = []
    this.selectedFiles = []
    if (data) {
      this.editedcommandes = data;
      this.showuploadform = !this.showuploadform;
      this.commandesForm.patchValue({
        description: this.editedcommandes.description,
        id: this.editedcommandes.id,
        ref: this.editedcommandes.ref,
        status: this.editedcommandes.status,
        client: this.editedcommandes.client,
        prix: this.editedcommandes.prix,
        typeCommande: this.editedcommandes.typeCommande
      });
      this.filesdata = this.editedcommandes.files_out
    } else {
      console.error('Invalid id:', data);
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
  selectType(event: any) {
    const value = event.target.value;

    if (value === "") {
      this.commandes = this.commandeslist.slice(0, 10);
    } else {
      const selectedId = Number(value);

      this.commandes = this.commandeslist.filter((item: any) => item.typeCommande === selectedId);
    }
  }


  onSubmit() {
    this.submitted = true
    if (
      this.commandesForm.invalid ||
      (this.selectedFiles.length === 0 && this.filesdata.length === 0) ||
      (this.selectedFiles.length + this.filesdata.length > 6)
    ) {
      return;
    }
    this.isLoading = true
    if (this.commandesForm.get('id')?.value) {
      const commandeDTO = this.commandesForm.value;
      commandeDTO.deletedfiles = this.deletedfiles
      commandeDTO.type = false
      const formData = new FormData();
      formData.append(
        'commande',
        new Blob([JSON.stringify(commandeDTO)], { type: 'application/json' })
      );
      this.selectedFiles.forEach(file => formData.append('files', file));
      this.commandeService.AdminupdateCommande(commandeDTO.id, formData).subscribe({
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

    }
    this.submitted = false
  }
  showupload() {
    this.showuploadform = true
    this.submitted = false;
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
    return commande && ['ACCEPTEE', 'EN_ATTENTE_PAIEMENT', 'TERMINEE'].includes(commande.status)
  }
  isDelitable(commande: any): boolean {
    return commande && (commande.status === "EN_ATTENTE");

  }

  download(file: Media) {
    if (!file) {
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
        console.error('Erreur lors du téléchargement', err);
      }
    });
  }
  accepterCommande() {
    this.AccepteRecordModal?.show()
  }
  refuserCommande() {
    this.RejectRecordModal?.show()
  }
  mettreEnAttente() {
    this.PendingRecordModal?.show()
  }
  payerCommande() {
    this.PendingPaymentModal?.show()
  }
  marquerEnAttentePaiement() {
    this.AttenyPaymentModal?.show()
  }
  openModal(action: string) {
    switch (action) {
      case 'accept':
        this.AccepteRecordModal?.show();
        break;
      case 'reject':
        this.RejectRecordModal?.show();
        break;
      case 'pending':
        this.PendingRecordModal?.show();
        break;
      case 'pendingPayment':
        this.AttenyPaymentModal?.show();

        break;
      case 'terminer':
        this.PendingPaymentModal?.show();
        break;
      case 'delete':
        this.deleteRecordModal?.show();
        break;
    }
  }
  confirmAction(action: string) {
    let newStatus: "EN_ATTENTE" | "ACCEPTEE" | "EN_COURS" | "REFUSEE" | "EN_ATTENTE_PAIEMENT" | "TERMINEE" | undefined;

    switch (action) {
      case 'accept': newStatus = 'ACCEPTEE'; break;
      case 'reject': newStatus = 'REFUSEE'; break;
      case 'pending': newStatus = 'EN_ATTENTE'; break;
      case 'pendingPayment': newStatus = 'EN_ATTENTE_PAIEMENT'; break;
      case 'terminer': newStatus = 'TERMINEE'; break;
      default: return;
    }

    if (!newStatus) {
      return;
    }

    this.commandesDetail.status = newStatus;
    const formData = new FormData();
    formData.append(
      'commande',
      new Blob([JSON.stringify(this.commandesDetail)], { type: 'application/json' })
    );
    this.commandeService.AdminupdateCommande(this.commandesDetail.id, formData).subscribe({
      next: (res) => {

        this.toastr.success('Commande mise à jour', 'Succès',);
        this.commandesDetail = res
        this.closeAllModals();
      },
      error: (err) => {
        this.toastr.warning(err?.error?.message || 'Erreur lors de la mise à jour.');
      }
    });
  }

  closeAllModals() {
    this.AccepteRecordModal?.hide();
    this.RejectRecordModal?.hide();
    this.PendingRecordModal?.hide();
    this.PendingPaymentModal?.hide();
    this.AttenyPaymentModal?.hide();
    this.deleteRecordModal?.hide();
  }


  // Vérifie si un bouton doit être affiché selon le statut
  showButton(action: string): boolean {
    const status = this.commandesDetail?.status;

    switch (action) {
      case 'pending': return status === 'ACCEPTEE' || status === 'REFUSEE';
      case 'accept': return status === 'EN_ATTENTE' || status === 'REFUSEE';
      case 'reject': return status === 'EN_ATTENTE' || status === 'ACCEPTEE';
      case 'edit': return ['ACCEPTEE', 'EN_ATTENTE_PAIEMENT', 'TERMINEE'].includes(status);
      case 'terminer': return status === 'EN_ATTENTE_PAIEMENT';
      case 'pendingPayment': return status === 'TERMINEE';
      default: return false;
    }
  }

}