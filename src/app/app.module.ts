import { BrowserModule } from '@angular/platform-browser';
import { NgModule, APP_INITIALIZER, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SideNavComponent } from './shared/components/side-nav/side-nav.component';
import { LoginComponent } from './shared/components/login/login.component';
import { Configuration } from './app.constants';
import { AppConfigService } from './app-config.service';
import { CustomInterceptor, DataAccessService } from './shared/services/dataaccess.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
/* import { EvaluationinstanceComponent } from './adminportal/components/evaluationinstance/evaluationinstance.component';
import { EvaluationinstanceFormComponent } from './adminportal/components/evaluationinstance/evaluationinstance-form.component';
import { AdminportalComponent } from './adminportal/adminportal.component'; */

import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { DashboardComponent } from './shared/components/dashboard/dashboard.component';
import { NotImplementedComponent } from './sample/not-implemented/not-implemented.component';
import { DxDrawerModule, DxListModule } from 'devextreme-angular';
/* import { ExaminerComponent } from './examiner/examiner.component'; */

/* ,
    EvaluationinstanceComponent,
    EvaluationinstanceFormComponent,
    AdminportalComponent, */

@NgModule({
  declarations: [
    AppComponent,
    SideNavComponent,
    LoginComponent,
    DashboardComponent,
    NotImplementedComponent
  ],
  
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgbModule,
    DxDrawerModule,
    
    DxListModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  providers: [{
    provide: APP_INITIALIZER,
    multi: true,
    deps: [AppConfigService],
    useFactory: (appConfigService: AppConfigService) => {
      return () => {
        //Make sure to return a promise!
        return appConfigService.loadAppConfig();
      };
    },
  }, Configuration, {
    provide: HTTP_INTERCEPTORS,
    useClass: CustomInterceptor,
    multi: true,
  },],
  bootstrap: [AppComponent]
})
export class AppModule { }
