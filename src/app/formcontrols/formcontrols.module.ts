import { NumberComponent } from './components/number/number.component';
import { ImageuploadModalComponent } from './components/imageupload-modal/imageupload-modal.component';
import { ImageuploadComponent } from './components/imageupload/imageupload.component';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import {NgbDateParserFormatter} from '@ng-bootstrap/ng-bootstrap';
import { MyNgbDateParserFormatter} from './../shared/services/dateformat.service';
import {SharedModule} from './../shared/shared.module';
import { InputComponent } from "./components/input/input.component";
import { LabelComponent } from "./components/label/label.component";
import { SelectComponent } from "./components/select/select.component";
import { AutocompleteComponent } from "./components/autocomplete/autocomplete.component";
//import { AutocompleteGridComponent } from "./components/autocomplete-grid/autocomplete-grid.component";
import { DateComponent } from "./components/date/date.component";
import { ButtonComponent } from "./components/button/button.component";
import { RadiobuttonComponent } from "./components/radiobutton/radiobutton.component";
import { MultiselectComponent} from "./components/multiselect/multiselect.component";
import { CheckboxComponent } from "./components/checkbox/checkbox.component"; 
import {FileuploadComponent} from './components/fileupload/fileupload.component';
import { ListButtonComponent } from "./components/list-button/list-button.component";
import { FormButtonComponent } from "./components/form-button/form-button.component";
import { TableComponent } from './components/table/table.component';
import { ModalComponent } from './components/modal/modal.component';
import { ColumnCreationComponent } from './components/column-creation/column-creation.component';
import { DropdownGridComponent } from './components/dropdown-grid/dropdown-grid.component';
import { DxTextBoxModule,DxCheckBoxModule,DxDateBoxModule ,DxButtonGroupModule,
        DxRadioGroupModule,DxTemplateModule,DxSelectBoxModule,
        DxTagBoxModule,DxPopupModule, DxButtonModule, DxGalleryModule,
        DxHtmlEditorModule,DxTextAreaModule,DxFormModule, DxTemplateHost,
        DxNumberBoxComponent, DxNumberBoxModule,DxPopoverModule  } from 'devextreme-angular';
import { TexteditorComponent} from './components/texteditor/texteditor.component';
import { TextareaComponent} from './components/textarea/textarea.component';
import { FilterWindowComponent } from './components/filter-window/filter-window.component';
import { AddressComponent } from './components/address/address.component';
import { AutocompleteGridComponent } from './components/autocomplete-grid/autocomplete-grid.component';

@NgModule({
  declarations: [
    InputComponent,
    LabelComponent,
    SelectComponent,
    AutocompleteComponent,
    DateComponent,
    ButtonComponent,
    RadiobuttonComponent,
    MultiselectComponent,
     CheckboxComponent, 
    /* DynamicFieldDirective,
    DynamicFormComponent, */
    FileuploadComponent,
    ListButtonComponent,
    FormButtonComponent,
    TableComponent,
    ModalComponent,
    ColumnCreationComponent,
    DropdownGridComponent,
    ImageuploadComponent,
    ImageuploadModalComponent,
    TexteditorComponent,
    TextareaComponent,
    NumberComponent,
    FilterWindowComponent,
    AddressComponent,
    AutocompleteGridComponent,
   
  ],
  imports: [
    CommonModule,
    NgbModule,
    ReactiveFormsModule,
    FormsModule,
   
    SharedModule,
    DxTextBoxModule,
    DxCheckBoxModule,
    DxRadioGroupModule,
    DxTemplateModule,
    DxDateBoxModule,
    DxSelectBoxModule,
    DxTagBoxModule,
   
    DxPopupModule,
    DxButtonModule,
    DxGalleryModule,
    DxHtmlEditorModule,
    DxTextAreaModule,
    DxFormModule,
    DxNumberBoxModule,
    DxPopoverModule,
    DxButtonGroupModule
  ],
  exports:[
    //DynamicFormComponent,
    InputComponent,
    SelectComponent,
    AutocompleteComponent,
    DateComponent,
    ButtonComponent,
    RadiobuttonComponent,
    MultiselectComponent,
    FileuploadComponent,
    CheckboxComponent,
    ListButtonComponent,
    FormButtonComponent,
    TableComponent,
    ColumnCreationComponent,
    DropdownGridComponent,
    ImageuploadComponent,
    ImageuploadModalComponent,
    TexteditorComponent,
    TextareaComponent,
    NumberComponent,
    FilterWindowComponent,
    AddressComponent,
    AutocompleteGridComponent
  ],
  schemas: [ CUSTOM_ELEMENTS_SCHEMA ],
  providers:[{provide: NgbDateParserFormatter, useFactory: () => new MyNgbDateParserFormatter('dd/MMM/yyyy')}],
  entryComponents: [
    InputComponent,
    LabelComponent,
    SelectComponent,
    AutocompleteComponent,
    DateComponent,
    ButtonComponent,
    RadiobuttonComponent,
    MultiselectComponent,
    FileuploadComponent,
    CheckboxComponent,
    TableComponent,
    ColumnCreationComponent,
    DropdownGridComponent,
    ImageuploadComponent,
    ImageuploadModalComponent,
    NumberComponent,
    FilterWindowComponent,
    AddressComponent,
    AutocompleteGridComponent
  ]
})
export class FormcontrolsModule { }
