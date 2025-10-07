import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';



import { SharedModule } from "../../shared/shared.module";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { ModalModule } from 'ngx-bootstrap/modal';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { NgPipesModule } from 'ngx-pipes';
import { SimplebarAngularModule } from 'simplebar-angular';
import { CommandeRoutingModule } from './commande-routing.module';
import { CommandeComponent } from './commande/commande.component';

@NgModule({
  declarations: [CommandeComponent],
  imports: [
    CommonModule,
    CommandeRoutingModule,
    SharedModule,
    PaginationModule.forRoot(),
    NgPipesModule,
    BsDatepickerModule,
    AutocompleteLibModule,
    ModalModule,
    CKEditorModule,
    FormsModule,
    ReactiveFormsModule,
    SimplebarAngularModule,
    BsDropdownModule.forRoot(),
  ]
})
export class CommandeModule { }
