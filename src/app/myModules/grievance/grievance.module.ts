import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GrievanceRoutingModule } from './grievance-routing.module';
import { GrievanceLayoutComponent } from './grievance-layout/grievance-layout.component';
import { GrivTestComponent } from './components/griv-test/griv-test.component';
import { DxButtonModule, DxDrawerModule, DxTreeViewModule } from 'devextreme-angular';


@NgModule({
  declarations: [
    GrievanceLayoutComponent,
    GrivTestComponent
  ],
  imports: [
    CommonModule,
    GrievanceRoutingModule,
    DxDrawerModule,
    DxButtonModule,
    DxTreeViewModule,
  ]
})
export class GrievanceModule { }
