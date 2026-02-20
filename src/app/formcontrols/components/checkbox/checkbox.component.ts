import { Component, OnInit, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
@Component({
  selector: "app-checkbox",
  template: `

  <div class="dx-field" [formGroup]="group">
  <div class="dx-field-label mylabel"
  [ngClass]="{'my-label-class': field.LabelName === '',
  'mylabeltop':field.LabelLocation==='top', 
  'mylabelleft':field.LabelLocation==='left'}">{{field.LabelName}}<span *ngIf="IsRequired" style="color:red">*</span></div>
  <div class=" dx-field-value" [style.width]="field.LabelLocation==='top' ? '100%' : '60%' "
  [ngClass]="{'myvaluetop':field.LabelLocation==='top', 
  'myvalueleft':field.LabelLocation==='left'}" *ngFor="let item of field.DefaultValues">
      <dx-check-box style="width:100%; float:none;"
          [name]="field.ValueExpr" 
          [formControlName]="field.ValueExpr"
          [width]="field.width"
         
          [disabled]="field.disabled"></dx-check-box>
  </div>
   
</div>
   
`,
  styles: [
    ' .custom-checkbox .custom-control-input:checked~.custom-control-label::before{border-color: darkblue;background-color:darkblue; }',
    '.custom-control-input:focus~.custom-control-label::before {  box-shadow: none;  }',
    '.custom-control-label { cursor: pointer;}'
   
      
  ]
})

export class CheckboxComponent implements OnInit {
  @Input()field: FieldConfig;
  @Input()group: FormGroup;
  item:any;
  IsRequired:boolean=false;
 
  constructor() {}
  ngOnInit() {
   
      //this.item=this.field.DefaultValues[0];
      if(this.field.Validations!=null){
        for(var i=0;i<this.field.Validations.length;i++){
          if(this.field.Validations[i].name=="required"){
            this.IsRequired=true;
          }
        }
      }
  }
}

