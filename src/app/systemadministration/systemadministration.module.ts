import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SystemadministrationRoutingModule } from './systemadministration-routing.module';
import { SystemadministrationComponent } from './systemadministration.component';
import { UserComponent } from './components/user/user.component';
import { UserFormComponent } from './components/user/user-form.component';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormcontrolsModule } from './../formcontrols/formcontrols.module';

import { UserRoleComponent } from './components/user-role/user-role.component';
import { UserRoleFromComponent } from './components/user-role/user-role-from.component';
import { CompanyComponent } from './components/company/company.component';
import { CompanyFormComponent } from './components/company/company-form.component';
import {
  DxTemplateModule, DxDataGridModule, DxButtonModule,
  DxPopupModule, DxCheckBoxModule, DxListModule,
  DxLoadIndicatorModule, DxTextBoxModule
} from 'devextreme-angular';
import { UsergroupComponent } from './components/usergroup/usergroup.component';
import { UsergroupFormComponent } from './components/usergroup/usergroup-form.component';
import { PrivilegeComponent } from './components/privilege/privilege.component';
import { PrivilegeFormComponent } from './components/privilege/privilege-form.component';
import { SharedModule } from './../shared/shared.module';
import { BranchComponent } from './components/branch/branch.component';
import { BranchFormComponent } from './components/branch/branch-form.component';
@NgModule({
  declarations: [SystemadministrationComponent, UserComponent, UserFormComponent, UserRoleComponent, UserRoleFromComponent, CompanyComponent, CompanyFormComponent,
    UsergroupComponent, UsergroupFormComponent, PrivilegeComponent, PrivilegeFormComponent, BranchComponent, BranchFormComponent,],

  imports: [
    CommonModule,
    SystemadministrationRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    FormcontrolsModule,
    SharedModule,
    DxDataGridModule,
    DxButtonModule,
    DxTemplateModule,
    DxPopupModule,
    DxCheckBoxModule,
    DxListModule,
    DxLoadIndicatorModule,
    DxTextBoxModule

  ]
})
export class SystemadministrationModule { }
