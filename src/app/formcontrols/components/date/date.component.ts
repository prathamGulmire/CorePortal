import { Component, OnInit, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
@Component({
  selector: "app-date",
  template: `
        <div class="dx-field" [formGroup]="group">
        <div class="dx-field-label" 
        [ngClass]="{'my-label-class': field.LabelName === '',
        'mylabeltop':field.LabelLocation==='top', 
        'mylabelleft':field.LabelLocation==='left'}">{{field.LabelName}}<span *ngIf="IsRequired" style="color:red">*</span></div>
        <div class=" dx-field-value" [style.width]="field.LabelLocation==='top' ? '100%' : '60%' "
        [ngClass]="{'myvaluetop':field.LabelLocation==='top', 
        'myvalueleft':field.LabelLocation==='left'}">
        <dx-date-box
        [formControlName]="field.ValueExpr" 
          [(value)]="field.DefaultValues"
          type="date"
          displayFormat="dd/MMM/yyyy"
          [disabled]="field.disabled"
          >
        </dx-date-box>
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
           <span class="help-block" *ngIf="group.get(field.ValueExpr).hasError(validation.name)  && group.get(field.ValueExpr).touched ">{{validation.message}}</span>
         </ng-container> */
export class DateComponent implements OnInit {
  @Input()field: FieldConfig;
  Data:any;
  @Input()group: FormGroup;
  IsRequired:boolean=false;
  IsLocation= true;

  constructor() {}
  ngOnInit() {
    if(this.field.LabelLocation =='top'){
      this.IsLocation=false;
    }
    if(this.field.Validations!=null){
      for(var i=0;i<this.field.Validations.length;i++){
        if(this.field.Validations[i].name=="required"){
          this.IsRequired=true;
        }
      }
    }
  }
  valueChanges(){
  /*   console.log(this.field.DefaultValues);
    console.log(this.group.get(this.field.ValueExpr)); */
    if(this.field.DefaultValues == null){
      this.group.get(this.field.ValueExpr).markAsTouched();
    }
   else{
    this.group.get(this.field.ValueExpr).markAsUntouched();
    this.group.get(this.field.ValueExpr).setErrors(null);
   }
   // alert("hi");
  }
  
}
