import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountUpModule } from 'ngx-countup';
import { ClientRoutingModule } from './client-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { ProgressbarModule } from 'ngx-bootstrap/progressbar';
import { SimplebarAngularModule } from 'simplebar-angular';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { ModalModule } from 'ngx-bootstrap/modal';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';
import { NgPipesModule } from 'ngx-pipes';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { ListComponent } from './list/list.component';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { FlatpickrModule } from 'angularx-flatpickr';
import { ProfileSettingsComponent } from './profile-settings/profile-settings.component';
import { PaymentComponent } from './payment/payment.component';

@NgModule({
  declarations: [
   ListComponent, ProfileSettingsComponent, PaymentComponent
  ],
  imports: [
    CommonModule,
    ClientRoutingModule,
    SharedModule,
    SharedModule,
    PaginationModule.forRoot(),
    NgPipesModule,
    AutocompleteLibModule,
    ModalModule,
    CKEditorModule,
    FormsModule,
    ReactiveFormsModule,
    SimplebarAngularModule,
    SlickCarouselModule,
    BsDropdownModule.forRoot(),
    BsDropdownModule.forRoot(),
    TabsModule.forRoot(),
    ProgressbarModule.forRoot(),
    NgSelectModule,
    FormsModule,
    ReactiveFormsModule,
    PaginationModule.forRoot(),
    AccordionModule.forRoot(),
    BsDatepickerModule,
    TooltipModule, CountUpModule,
    FlatpickrModule.forRoot(),


  ]
})
export class ClientModule { }
