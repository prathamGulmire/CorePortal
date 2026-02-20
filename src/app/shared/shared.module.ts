import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxPopupModule, DxLoadPanelModule, DxToastModule, DxLoadIndicatorModule } from 'devextreme-angular';
import { DeleteConfirmationComponent } from './../shared/components/delete-confirmation/delete-confirmation.component';
import { NotificationComponent } from './../shared/components/notification/notification.component';
import { ApiErrorhandleComponent } from './components/api-errorhandle/api-errorhandle.component';
import { LoadIndicatorComponent } from './components/load-indicator/load-indicator.component';
import { HeaderComponent } from './components/header/header.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from './components/login/login.component';

@NgModule({
  declarations: [
    DeleteConfirmationComponent,
    NotificationComponent,
    ApiErrorhandleComponent,
    LoadIndicatorComponent,
    HeaderComponent,
    DashboardComponent,
  ],
  imports: [
    CommonModule,
    DxPopupModule,
    DxToastModule,
    DxLoadIndicatorModule,
    DxLoadPanelModule,
    FormsModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  exports: [
    DeleteConfirmationComponent,
    NotificationComponent,
    ApiErrorhandleComponent,
    LoadIndicatorComponent
  ]
})
export class SharedModule { }
