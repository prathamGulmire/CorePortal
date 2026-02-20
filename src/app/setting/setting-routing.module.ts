import { StagesFormComponent } from './components/stages/stages-form.component';
import { StagesComponent } from './components/stages/stages.component';
import { ReasonsFormComponent } from './components/reasons/reasons-form.component';
import { ReasonsComponent } from './components/reasons/reasons.component';
import { ChannelsFormComponent } from './components/channels/channels-form.component';
import { ChannelsComponent } from './components/channels/channels.component';
import { ActivitytypesFormComponent } from './components/activitytypes/activitytypes-form.component';
import { ActivitytypesComponent } from './components/activitytypes/activitytypes.component';
import { BusinesstypesFormComponent } from './components/businesstypes/businesstypes-form.component';
import { BusinesstypesComponent } from './components/businesstypes/businesstypes.component';
import { UnitsFormComponent } from './components/units/units-form.component';
import { UnitsComponent } from './components/units/units.component';
import { CitiesFormComponent } from './components/cities/cities-form.component';
import { CitiesComponent } from './components/cities/cities.component';
import { StatesFormComponent } from './components/states/states-form.component';
import { StatesComponent } from './components/states/states.component';
import { CountriesformComponent } from './components/countries/countries-form.component';
import { CountriesComponent } from './components/countries/countries.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { SettingComponent } from './setting.component';
import { AreaComponent } from './components/area/area.component';
import { AreaFormComponent } from './components/area/area-form.component';
const routes: Routes = [
  {
    path: 'countries',
    component: SettingComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: CountriesComponent }
    ]
  },
  {
    path: 'countries-form',
    component: SettingComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: CountriesformComponent}
    ]
  },
  {
    path: 'states',
    component: SettingComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: StatesComponent}
    ]
  },
  {
    path: 'states-form',
    component: SettingComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: StatesFormComponent}
    ]
  },
  {
    path: 'cities',
    component: SettingComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: CitiesComponent}
    ]
  },
  {
    path: 'cities-form',
    component: SettingComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: CitiesFormComponent}
    ]
  },
  {
    path: 'units',
    component: SettingComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: UnitsComponent}
    ]
  },
    {
      path: 'units-form',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: UnitsFormComponent}
      ]
    },
    {
      path: 'businesstypes',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: BusinesstypesComponent}
      ]
    },
    {
      path: 'businesstypes-form',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: BusinesstypesFormComponent}
      ]
    },
    {
      path: 'activitytypes',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: ActivitytypesComponent}
      ]
    },
    {
      path: 'activitytypes-form',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: ActivitytypesFormComponent}
      ]
    },
    {
      path: 'channels',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: ChannelsComponent}
      ]
    },
    {
      path: 'channels-form',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: ChannelsFormComponent}
      ]
    },
    {
      path: 'reasons',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: ReasonsComponent}
      ]
    },
    {
      path: 'reasons-form',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: ReasonsFormComponent}
      ]
    },
    {
      path: 'stages',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: StagesComponent}
      ]
    },
    {
      path: 'stages-form',
      component: SettingComponent,
      data: {
        breadcrumb: "",
        headerLabel: ""
      },
      children: [
        { path: '', component: StagesFormComponent}
      ]
  },
  {
    path: 'area',
    component: SettingComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: AreaComponent}
    ]
  },
  {
    path: 'area-form',
    component: SettingComponent,
    data: {
      breadcrumb: "",
      headerLabel: ""
    },
    children: [
      { path: '', component: AreaFormComponent}
    ]
}
];


  @NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
  })
export class SettingRoutingModule { }
