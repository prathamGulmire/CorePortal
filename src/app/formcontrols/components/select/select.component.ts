import { Component, OnInit, Output,EventEmitter, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig,IComp } from "../../field.interface";
import { Configuration}from "../../../app.constants"
//import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: "app-select",
  template: `
  <div class="dx-field" [formGroup]="group" *ngIf="Isvisible">
  <div class="dx-field-label" 
  [ngClass]="{'my-label-class': field.LabelName === '',
  'mylabeltop':field.LabelLocation==='top', 
  'mylabelleft':field.LabelLocation==='left'}">{{field.LabelName}}<span *ngIf="IsRequired" style="color:red">*</span></div>
  <div class=" dx-field-value" [style.width]="field.LabelLocation==='top' ? '100%' : '60%' "
  [ngClass]="{'myvaluetop':field.LabelLocation==='top', 
  'myvalueleft':field.LabelLocation==='left'}">
      <dx-select-box 
          [dataSource]="field.DefaultValues"
          [searchEnabled]="true"
          [valueExpr]="field.ValueExpr"
          [displayExpr]="field.DisplayExpr"
          [formControlName]="field.ValueExpr"
          [name]="field.ValueExpr"
          (onOpened)="onOpened()"
          (onValueChanged)="onItemClick($event)"
          [disabled]="field.disabled"
          >
          </dx-select-box>
  </div>

</div>
<app-api-errorhandle *ngIf="apiErrShow" [errmsg]="apiErr"></app-api-errorhandle>
 <ng-container *ngFor="let validation of field.Validations;"> 
              <span class="help-block" *ngIf="group.get(field.ValueExpr).hasError(validation.name) && group.get(field.ValueExpr).touched">{{validation.message}}</span>
</ng-container> 
`,
  styles: []
})

export class SelectComponent implements OnInit,IComp {
  @Input()field: any;
  @Input()group: FormGroup;
  Data:any;
  IsEmit:boolean;
  ValueExpr:any;
  IsRequired:boolean=false;
  Isvisible:boolean=true;
  @Output() event: EventEmitter<any> = new EventEmitter<any>();
  IsLocation=true;
  apiErr: any;
  apiErrShow = false;
/*   <span class="help-block" *ngIf="!ValueExpr.valid && ValueExpr.touched">{{validation.message}}</span>
 */
  constructor(private Configuration:Configuration) {}
  text: string;
 // event: any;
  ngOnInit() {
    if(this.field.LabelLocation =='top'){
      this.IsLocation=false;
    }
    this.ValueExpr=this.field.ValueExpr;
    if(this.field.Validations!=null){
      for(var i=0;i<this.field.Validations.length;i++){
        if(this.field.Validations[i].name=="required"){
          this.IsRequired=true;
        }
      }
    }
  }
  onOpened(){
    this.apiErrShow=false;
    this.Isvisible=true;
    if(this.field.GetApi!=""){
      //this.field.GetApi=this.field.GetApi+'?companyID='+this.Configuration.companyID;
      if(this.field.DefaultValues==null || this.field.DefaultValues==undefined ||
       this.field.DefaultValues.length==0){
        var temp:any=[];
      //  this.SpinnerService.show();
        this.Configuration.GetDataWithApi(this.field.GetApi)
        .subscribe((data: []) => temp = data,
        err => {
     //    this.SpinnerService.hide();
         this.apiErr = this.Configuration.getErrorMessage(err);
         this.apiErrShow = true;
        },
        () => {
           //    this.SpinnerService.hide();
               this.field.DefaultValues = temp;
              
        });
      }
    }
  }
  onItemClick(e){debugger
   // this.group.get(this.field.ValueExpr).setValue(e.value);
    this.field.selectedItems=this.group.get(this.field.ValueExpr).value;
    this.field.group=this.group;
    if(this.field.selectedItems!=undefined){
    this.event.emit(this.field);
    }
  }
  onDeItemSelect(e){
    this.field.selectedItems=[];
    this.group.get(this.field.ValueExpr).setValue('');
    this.group.get(this.field.ValueExpr).markAsTouched();
    this.event.emit(this.field);
  }
  onDeSelectAll(e){
    this.field.selectedItems=[];
    this.group.get(this.field.ValueExpr).setValue('');
    this.group.get(this.field.ValueExpr).markAsTouched();
    this.event.emit(this.field);

  }
}
