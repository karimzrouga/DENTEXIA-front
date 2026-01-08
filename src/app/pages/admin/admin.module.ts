import { AccordionModule } from 'ngx-bootstrap/accordion';
import { ProgressbarModule } from 'ngx-bootstrap/progressbar';
import { NgSelectModule } from '@ng-select/ng-select';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';


// page route
import { SettingComponent } from './setting/setting/setting.component';
import { AccueilComponent } from './setting/accueil/accueil.component';
import { ServiceComponent } from './setting/service/service.component';
import { ProfileSettingsComponent } from './setting/profile-settings/profile-settings.component';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { NgPipesModule } from 'ngx-pipes';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';
import { ModalModule } from 'ngx-bootstrap/modal';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SimplebarAngularModule } from 'simplebar-angular';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { AdminRoutingModule } from './admin-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { ClientComponent } from './client/client.component';
import { CommandeComponent } from './commande/commande.component';
import { TypecommandeComponent } from './typecommande/typecommande.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { CountUpModule } from 'ngx-countup';
import { NgxEchartsModule } from 'ngx-echarts';
import * as echarts from 'echarts';

@NgModule({
  declarations: [SettingComponent,
    AccueilComponent,
    ServiceComponent,
    ProfileSettingsComponent, ClientComponent, CommandeComponent, TypecommandeComponent,
    DashboardComponent,

  ],
  imports: [
    SharedModule,
    AdminRoutingModule,
    NgPipesModule,
    AutocompleteLibModule,
    ModalModule,
    CKEditorModule,
    SimplebarAngularModule,
    SlickCarouselModule,
    CommonModule,
    BsDropdownModule.forRoot(),
    TabsModule.forRoot(),
    ProgressbarModule.forRoot(),
    NgSelectModule,
    FormsModule,
    ReactiveFormsModule,
    PaginationModule.forRoot(),
    AccordionModule.forRoot(),
    CountUpModule,
    NgxEchartsModule.forRoot({ echarts }),
    NgApexchartsModule

  ]
})
export class AdminModule { }
