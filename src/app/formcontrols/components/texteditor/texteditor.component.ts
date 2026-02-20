import { Component, OnInit, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
@Component({
  selector: "app-texteditor",
  template: `
  <div class="dx-field" [formGroup]="group">
  <div class="dx-field-label" 
  [ngClass]="{'my-label-class': field.LabelName === '',
  'mylabeltop':field.LabelLocation==='top', 
  'mylabelleft':field.LabelLocation==='left'}">{{field.LabelName}}<span *ngIf="IsRequired" style="color:red">*</span></div>
  <div class=" dx-field-value" [style.width]="field.LabelLocation==='top' ? '100%' : '60%' "
  [ngClass]="{'myvaluetop':field.LabelLocation==='top', 
  'myvalueleft':field.LabelLocation==='left'}">
  <dx-html-editor height="300px">
  <dxo-toolbar >
      <dxi-item formatName="undo"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="redo"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="separator"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="size"   locateInMenu="never" [formatValues]="['8pt', '10pt', '12pt', '14pt', '18pt', '24pt', '36pt']"></dxi-item>
      <dxi-item formatName="font"   locateInMenu="never" [formatValues]="['Arial', 'Courier New', 'Georgia', 'Impact', 'Lucida Console', 'Tahoma', 'Times New Roman', 'Verdana']"></dxi-item>
      <dxi-item formatName="separator"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="bold"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="italic"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="strike"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="underline"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="separator"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="alignLeft"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="alignCenter"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="alignRight"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="alignJustify"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="separator"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="orderedList"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="bulletList"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="separator"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="header"   locateInMenu="never" [formatValues]="[false, 1, 2, 3, 4, 5]"></dxi-item>
      <dxi-item formatName="separator"   locateInMenu="never"></dxi-item>
      <dxi-item formatName="color"   locateInMenu="auto"></dxi-item>
      <dxi-item formatName="background"   locateInMenu="auto"></dxi-item>
      <dxi-item formatName="separator"   locateInMenu="auto"></dxi-item>
      <dxi-item formatName="link"   locateInMenu="auto"></dxi-item>
      <dxi-item formatName="image"   locateInMenu="auto"></dxi-item>
      <dxi-item formatName="separator"   locateInMenu="auto"></dxi-item>
      <dxi-item formatName="clear"   locateInMenu="auto"></dxi-item>
      <dxi-item formatName="codeBlock"   locateInMenu="auto"></dxi-item>
      <dxi-item formatName="blockquote"   locateInMenu="auto"></dxi-item>
  </dxo-toolbar>
  <dxo-media-resizing
      [enabled]=true>
  </dxo-media-resizing>
</dx-html-editor>
​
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
export class TexteditorComponent implements OnInit {
  
  @Input()field:any;
  Data:any;
  @Input()group: FormGroup;
  ValuExpr:any='';
  IsRequired:boolean=false;
  IsLocation=true;
  isMultiline: boolean = true;
  constructor() {}
  ngOnInit() {debugger
    
    if(this.field==undefined){
      this.field=[];
      this.field.LabelLocation ='top';
      this.field.LabelName ='descripion';

    }
    if(this.field.LabelName==undefined){
      this.field.LabelName ='descripion';
    }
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
