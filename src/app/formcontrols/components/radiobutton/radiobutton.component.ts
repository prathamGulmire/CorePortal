import { Component, OnInit, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
@Component({
  selector: "app-radiobutton",
  template: `
  <div class="dx-field" [formGroup]="group">
  <div class="dx-field-label" 
  [ngClass]="{'my-label-class': field.LabelName === '',
  'mylabeltop':field.LabelLocation==='top', 
  'mylabelleft':field.LabelLocation==='left'}">{{field.LabelName}}<span *ngIf="IsRequired" style="color:red">*</span></div>
  <div class=" dx-field-value" [style.width]="field.LabelLocation==='top' ? '100%' : '60%' "
  [ngClass]="{'myvaluetop':field.LabelLocation==='top', 
  'myvalueleft':field.LabelLocation==='left'}">
      <dx-radio-group
          [items]="field.DefaultValues"
          [displayExpr]="field.DisplayExpr"
          [valueExpr]="field.ValueExpr"
          [formControlName]="field.ValueExpr"
          [name]="field.ValueExpr"
          layout="horizontal"
          [disabled]="field.disabled">
      </dx-radio-group>
  </div>
  <ng-container *ngFor="let validation of field.Validations;">
  <span class="help-block " 
  [ngClass]="{'dx-field-value':IsLocation}"
  *ngIf="group.get(field.ValueExpr).hasError(validation.name)  && group.get(field.ValueExpr).touched ">{{validation.message}}</span>
 </ng-container>  
</div>
   
`,
  styles: [
    '.custom-control-input:checked~.custom-control-label::before {border-color: darkblue;background-color: darkblue; }',
      
      '.custom-control-input:focus~.custom-control-label::before {  box-shadow: none;  }',
         
      '.custom-control-label { cursor: pointer;}'
      
      
  ]
})
/* <ng-container *ngFor="let validation of field.Validations;">
          <span class="help-block" *ngIf="group.get(field.ValueExpr).hasError(validation.name) && group.get(field.ValueExpr).touched">{{validation.message}}</span>
          </ng-container> */
export class RadiobuttonComponent implements OnInit {
 @Input() field: FieldConfig;
 @Input() group: FormGroup;
  item:any;
  IsRequired:boolean=false;
  IsLocation: boolean=true;
  constructor() {}
  ngOnInit() {
    if(this.field.LabelLocation =='top'){
      this.IsLocation=false;
    }
      this.item=this.field.DefaultValues[0];
      if(this.field.Validations!=null){
        for(var i=0;i<this.field.Validations.length;i++){
          if(this.field.Validations[i].name=="required"){
            this.IsRequired=true;
          }
        }
      }
  }
  setradio(e: string): void   
  {  
    alert("hi");
       // this.selectedLink = e;  
          
  }  
}
/* <span class="help-block" *ngIf="group.get(field.ValueExpr).hasError(validation.name)  && group.get(field.ValueExpr).touched ">{{validation.message}}</span> */