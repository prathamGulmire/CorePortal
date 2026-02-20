import { Component, OnInit, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
@Component({
  selector: "app-textarea",
  template: `
  <div class="dx-field" [formGroup]="group">
  <div class="dx-field-label" 
  [ngClass]="{'my-label-class': field.LabelName === '',
  'mylabeltop':field.LabelLocation==='top', 
  'mylabelleft':field.LabelLocation==='left'}">{{field.LabelName}}<span *ngIf="IsRequired" style="color:red">*</span></div>
  <div class=" dx-field-value" [style.width]="field.LabelLocation==='top' ? '100%' : '60%' "
  [ngClass]="{'myvaluetop':field.LabelLocation==='top', 
  'myvalueleft':field.LabelLocation==='left'}">
      <dx-text-area [name]="field.ValueExpr" 
      [formControlName]="field.ValueExpr"
        [height]="90"
        [maxLength]="maxLength"
        [disabled]="field.disabled">
    </dx-text-area>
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
/* <span class="help-block" *ngIf="group.get(field.ValueExpr).hasError(validation.name)  && group.get(field.ValueExpr).touched ">{{validation.message}}</span>
 */
export class TextareaComponent implements OnInit {
  @Input()field: FieldConfig;
  Data:any;
  @Input()group: FormGroup;
  ValuExpr:any='';
  IsRequired:boolean=false;
  IsLocation=true;
  maxLength:any;
  constructor() {}
  ngOnInit() {debugger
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
  }
  /*             <span class="help-block" *ngIf="group.get(field.ValueExpr).hasError(validation.name)">Please enter a valid name!</span>
 */
}
