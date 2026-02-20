import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GrievanceLayoutComponent } from './grievance-layout/grievance-layout.component';
import { GrivTestComponent } from './components/griv-test/griv-test.component';

const routes: Routes = [
  {
    path: '',
    component: GrievanceLayoutComponent,
    children: [
      {
        path: 'grivTest',
        component: GrivTestComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GrievanceRoutingModule { }
