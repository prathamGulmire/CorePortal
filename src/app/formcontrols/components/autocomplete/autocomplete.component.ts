import { Component, OnInit, Output, EventEmitter, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
//import{UserService, User}from'./../../../systemadminstration/services/user.service';
import { Configuration } from './../../../app.constants';

@Component({
  selector: "app-autocomplete",
  template: `
  <div class="dx-field" [formGroup]="group">
  <div class="dx-field-label" 
  [ngClass]="{'my-label-class': field.LabelName === '',
  'mylabeltop':field.LabelLocation==='top', 
  'mylabelleft':field.LabelLocation==='left'}">{{field.LabelName}}<span *ngIf="IsRequired" style="color:red">*</span></div>
  <div class=" dx-field-value" [style.width]="field.LabelLocation==='top' ? '100%' : '60%' "
  [ngClass]="{'myvaluetop':field.LabelLocation==='top', 
  'myvalueleft':field.LabelLocation==='left'}">
          <dx-tag-box
          [dataSource]="field.DefaultValues"
          [showSelectionControls]="true"
          [valueExpr]="field.ValueExpr"
          [displayExpr]="field.DisplayExpr"
          [formControlName]="field.ValueExpr"
          [name]="field.ValueExpr"
          showDropDownButton=true
          showClearButton=true
          searchEnabled=true
          (onInput)="onSearch($event)"
          [disabled]="field.disabled">
      </dx-tag-box>
  </div>
  <ng-container *ngFor="let validation of field.Validations;">
  <span class="help-block " 
  [ngClass]="{'dx-field-value':IsLocation}"
  *ngIf="group.get(field.ValueExpr).hasError(validation.name)  && group.get(field.ValueExpr).touched ">{{validation.message}}</span>
 </ng-container>  
</div>
`,
  styles: []
})
/* <ng-container *ngFor="let validation of field.Validations;"> 
      <span class="help-block" *ngIf="group.get(field.ValueExpr).hasError(validation.name) && group.get(field.ValueExpr).touched">{{validation.message}}</span>
      </ng-container> */
export class AutocompleteComponent implements OnInit {

  @Input() field: any;
  @Input() group: FormGroup;

  autojson: any;
  itemList: any = [];
  ValueExpr: any;
  FormName: string;
  IsLocation = true;
  IsRequired: boolean = false;
  DefaultValues = [{
    "Customer": "Rishabh Gupta",
    "CustomerId": 1
  },
  {
    "Customer": "Rishika Patil",
    "CustomerId": 2
  }]

  @Output() event: EventEmitter<any> = new EventEmitter<any>();

  /*   private UserService:UserService,
   */
  constructor(private Configuration: Configuration) { }
  ngOnInit() {
    if (this.field.LabelLocation == 'top') {
      this.IsLocation = false;
    }
    this.ValueExpr = this.field.ValueExpr;
    if (this.field.Validations != null) {
      for (var i = 0; i < this.field.Validations.length; i++) {
        if (this.field.Validations[i].name == "required") {
          this.IsRequired = true;
        }
      }
    }
  }


  /* # After typing min 3 characters ,data will be feched from api for autocomplete */
  onSearch(event) {
    debugger;
    console.log(event.event.target.value);
    if (event.event.target.value.length > 2) {
      this.field.DefaultValues = this.DefaultValues;
    }
  }

  onItemSelect(e) {
    debugger
    this.group.get(this.field.ValueExpr).setValue(this.field.selectedItems);
  }
  onSelectAll(e) {
    this.group.get(this.field.ValueExpr).setValue(this.field.selectedItems);
  }

  onDeItemSelect(e) {
    debugger
    if (this.field.selectedItems.length == 0) {
      this.group.get(this.field.ValueExpr).setValue('');
      this.group.get(this.field.ValueExpr).markAsTouched();
    }
  }
  onDeSelectAll(e) {
    debugger
    this.field.selectedItems = [];
    this.group.get(this.field.ValueExpr).setValue([]);
    this.group.get(this.field.ValueExpr).markAsTouched();
  }

}
