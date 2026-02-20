import { Component, Input, Output,EventEmitter, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-number',
  template: `
  <div class="dx-field" [formGroup]="group">
  <div class="dx-field-label" 
  [ngClass]="{'my-label-class': field.LabelName === '',
  'mylabeltop':field.LabelLocation==='top', 
  'mylabelleft':field.LabelLocation==='left'}">{{field.LabelName}}<span *ngIf="IsRequired" style="color:red">*</span></div>
  <div class=" dx-field-value" [style.width]="field.LabelLocation==='top' ? '100%' : '60%' "
  [ngClass]="{'myvaluetop':field.LabelLocation==='top', 
  'myvalueleft':field.LabelLocation==='left'}">

      <dx-number-box  [name]="field.ValueExpr" 
      [formControlName]="field.ValueExpr" 
      [value]="500"
      [min]="0" 
      [format]="field.Format" [maxLength]="field.maxLength"
      [showSpinButtons]="false"
      [disabled]="field.disabled"
      (onChange)="keyDown($event)"
    ></dx-number-box>
    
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
export class NumberComponent implements OnInit {

  @Input()field: any;
  Data:any;
  @Input()group: FormGroup;
  ValuExpr:any='';
  IsRequired:boolean=false;
  IsLocation=true;
  @Output() event: EventEmitter<any> = new EventEmitter<any>();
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
  }
  keyDown(){
    this.field.selectedItems=this.group.get(this.field.ValueExpr).value;
    this.field.group=this.group;
    if(this.field.ValueExpr!=undefined){
    this.event.emit(this.field);
    }
  }
  /* onItemClick(e){debugger
     this.field.ValueExpr=this.group.get(this.field.ValueExpr).value;
     this.event.emit(this.field);
   } */
}

