import { ChannelsFormComponent } from './components/channels/channels-form.component';
import { ChannelsComponent } from './components/channels/channels.component';
import { SettingRoutingModule } from './setting-routing.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CountriesComponent } from './components/countries/countries.component';
import { CountriesformComponent } from './components/countries/countries-form.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { FormcontrolsModule } from '../formcontrols/formcontrols.module';
import { DxDataGridModule, DxButtonModule,
        DxTemplateModule, DxPopupModule, DxTabPanelModule, DxSelectBoxModule,
        DxTextBoxModule, DxCheckBoxModule, DxRadioGroupModule, DxDateBoxModule,
        DxTagBoxModule, DxFormModule, DxTreeListModule } from 'devextreme-angular';
import { StatesComponent } from './components/states/states.component';
import { StatesFormComponent } from './components/states/states-form.component';
import { CitiesComponent } from './components/cities/cities.component';
import { CitiesFormComponent } from './components/cities/cities-form.component';
import { UnitsComponent } from './components/units/units.component';
import { UnitsFormComponent } from './components/units/units-form.component';
import { BusinesstypesComponent } from './components/businesstypes/businesstypes.component';
import { BusinesstypesFormComponent } from './components/businesstypes/businesstypes-form.component';
import { ActivitytypesComponent } from './components/activitytypes/activitytypes.component';
import { ActivitytypesFormComponent } from './components/activitytypes/activitytypes-form.component';
import { ReasonsComponent } from './components/reasons/reasons.component';
import { ReasonsFormComponent } from './components/reasons/reasons-form.component';
import { StagesComponent } from './components/stages/stages.component';
import { StagesFormComponent } from './components/stages/stages-form.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SharedModule } from '../shared/shared.module';
import { AreaComponent } from './components/area/area.component';
import { AreaFormComponent } from './components/area/area-form.component';
import { SettingComponent } from './setting.component';



@NgModule({
  declarations: [ SettingComponent, CountriesComponent, CountriesformComponent, StatesComponent, StatesFormComponent, CitiesComponent, CitiesFormComponent, UnitsComponent, UnitsFormComponent, BusinesstypesComponent, BusinesstypesFormComponent, ActivitytypesComponent, ActivitytypesFormComponent,
  ChannelsComponent,ChannelsFormComponent, ReasonsComponent, ReasonsFormComponent, StagesComponent, StagesFormComponent, AreaComponent, AreaFormComponent ],
  imports: [
    CommonModule,
    SettingRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    FormcontrolsModule,
    DxDataGridModule,
    DxButtonModule,
    DxTemplateModule,
    DxPopupModule,
    DxTabPanelModule,
    DxSelectBoxModule,
    DxTextBoxModule,
    DxCheckBoxModule,
    DxRadioGroupModule,
    DxTemplateModule,
    DxDateBoxModule,
    DxSelectBoxModule,
    DxTagBoxModule,
    DxFormModule,
    DxTreeListModule,
    NgbModule,
    FormcontrolsModule,
    SharedModule,
     ]
})
export class SettingModule { }
