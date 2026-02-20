import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SystemadministrationModule} from './systemadministration/systemadministration.module';
import { DashboardComponent } from './shared/components/dashboard/dashboard.component';
import { NotImplementedComponent } from './sample/not-implemented/not-implemented.component';
import { LoginComponent } from './shared/components/login/login.component';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: "full"
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'Grievance',
    loadChildren: () => import('./myModules/grievance/grievance.module').then(m => m.GrievanceModule)
  },
  {
    path: '**',
    component: NotImplementedComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }