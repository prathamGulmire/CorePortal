import { Component, OnInit, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
@Component({
  selector: "app-multiselect",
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
export class MultiselectComponent implements OnInit {
  @Input()field: any;
  @Input()group: FormGroup;
  Data:any;
  IsRequired:boolean=false;
  IsLocation=true;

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
  
  onItemSelect(e){
    this.group.get(this.field.ValueExpr).setValue(this.field.selectedItems);
  }

  onSelectAll(e){
    this.group.get(this.field.ValueExpr).setValue(this.field.selectedItems);
  }
  onDeItemSelect(e){debugger
    if(this.field.selectedItems.length==0){
      this.group.get(this.field.ValueExpr).setValue('');
      this.group.get(this.field.ValueExpr).markAsTouched();
    }
  }
  onDeSelectAll(e){
    this.field.selectedItems=[];
    this.group.get(this.field.ValueExpr).setValue([]);
    this.group.get(this.field.ValueExpr).markAsTouched();

  }
}
