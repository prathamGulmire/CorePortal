import { PrivilegeFormComponent } from './components/privilege/privilege-form.component';
import { PrivilegeComponent } from './components/privilege/privilege.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SystemadministrationComponent } from './systemadministration.component';
import { UserComponent } from './components/user/user.component';
import { UserFormComponent } from './components/user/user-form.component';
import { UserRoleComponent } from './components/user-role/user-role.component';
import { UserRoleFromComponent } from './components/user-role/user-role-from.component';
import { CompanyComponent } from './components/company/company.component';
import { CompanyFormComponent } from './components/company/company-form.component';
import { UsergroupFormComponent } from './components/usergroup/usergroup-form.component';
import { UsergroupComponent } from './components/usergroup/usergroup.component';
import { AuthService } from '../shared/services/auth.service';
import { BranchComponent } from './components/branch/branch.component';
import { BranchFormComponent } from './components/branch/branch-form.component';


const routes: Routes = [
  {
    path: 'user',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: UserComponent }
    ]
  },
  {
    path: 'user-form',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: UserFormComponent }
    ]
  },
  {
    path: 'user-role',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: UserRoleComponent }
    ]
  },
  {
    path: 'user-role-from',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: UserRoleFromComponent }
    ]
  },
  {
    path: 'company',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: CompanyComponent }
    ]
  },
  {
    path: 'company-form',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component:CompanyFormComponent }
    ]
  },
  {
    path: 'usergroup',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component:UsergroupComponent  }
    ]
  },
  {
    path: 'usergroup-form',
    
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    
    children: [
    //  {path: '', redirectTo: 'user'},
     // {path: '**', component:UserComponent},
      { path: '', component:UsergroupFormComponent }
    ]
  },
  {
    path: 'privilege',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component:PrivilegeComponent }
    ]
  },
  {
    path: 'privilege-form',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component:PrivilegeFormComponent  }
    ]
  },
  {
    path: 'branch',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component:BranchComponent }
    ]
  },
  {
    path: 'branch-form',
    component: SystemadministrationComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component:BranchFormComponent  }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SystemadministrationRoutingModule { }
