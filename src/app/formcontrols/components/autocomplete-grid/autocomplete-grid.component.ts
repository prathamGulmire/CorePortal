import { Component, OnInit, Output, EventEmitter, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import{Configuration}from '../../../app.constants';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: "app-autocomplete-grid",
  template: `
  <div class="dx-field" [formGroup]="group">
  <div class="dx-field-label" 
  [ngClass]="{'my-label-class': field.LabelName === '',
  'mylabeltop':field.LabelLocation==='top', 
  'mylabelleft':field.LabelLocation==='left'}">{{field.LabelName}}<span *ngIf="IsRequired" style="color:red">*</span></div>
  <div class=" dx-field-value" [style.width]="field.LabelLocation==='top' ? '100%' : '60%' "
  [ngClass]="{'myvaluetop':field.LabelLocation==='top', 
  'myvalueleft':field.LabelLocation==='left'}">
  <dx-drop-down-box
  [valueExpr]="field.ValueExpr"
  [displayExpr]="field.DisplayExpr"
  [deferRendering]="false"
  [formControlName]="field.ValueExpr"
  [name]="field.ValueExpr"
  [showClearButton]="true"
  [dataSource]="field.DefaultValues"
  [acceptCustomValue]="true"
  [openOnFieldClick]="false"
  (onInput)="onSearch($event)"
 (onValueChanged)="onValueChanged($event)">

<div *dxTemplate="let data of 'content'">
  <dx-data-grid
          [dataSource]="field.DefaultValues"
          [columns]="field.columns"
          [selection]="{ mode:'single' }"
          [hoverStateEnabled]="true"
          [paging]="{ enabled: true, pageSize: 10 }"
          [filterRow]="{ visible: true }"
          [scrolling]="{ mode: 'infinite' }"
          height="100%"
          width="100%"
          (onRowClick)="onItemClick($event)">
          <dxo-filter-row [visible]="false"></dxo-filter-row>
  </dx-data-grid>
</div>
</dx-drop-down-box>
  </div>
  <ng-container *ngFor="let validation of field.Validations;">
  <span class="help-block " 
  [ngClass]="{'dx-field-value':IsLocation}"
  *ngIf="group.get(field.ValueExpr).hasError(validation.name)  && group.get(field.ValueExpr).touched ">{{validation.message}}</span>
 </ng-container>  
</div>
<app-api-errorhandle *ngIf="apiErrShow" [errmsg]="apiErr"></app-api-errorhandle>
<ngx-spinner bdColor="rgba(51, 51, 51, 0.8)" size="default" type="ball-spin-clockwise">  
  <p style="color: white">Please Wait. </p>  
</ngx-spinner>
`,
  styles: []
})
/* <ng-container *ngFor="let validation of field.Validations;"> 
      <span class="help-block" *ngIf="group.get(field.ValueExpr).hasError(validation.name) && group.get(field.ValueExpr).touched">{{validation.message}}</span>
      </ng-container> */
export class AutocompleteGridComponent implements OnInit {
  @Input()field: any;
  @Input()group: FormGroup;
  autojson:any;
  itemList : any = [];
  ValueExpr:any;
  FormName:string;
  IsLocation=true;
  IsRequired:boolean=false;
  DefaultValues:any=[];
  apiErr: any;
  apiErrShow = false;
  @Output() event: EventEmitter<any> = new EventEmitter<any>();
  comp:any;
  constructor(private Configuration:Configuration,private SpinnerService: NgxSpinnerService) {}
  ngOnInit() {debugger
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
  

   /* # After typing min 3 characters ,data will be feched from api for autocomplete */
   onSearch(event) {debugger
    if(event.event.target.value.length>2)
    {
      this.field.columns=[];
      this.SpinnerService.show();
      this.apiErrShow = false;
      var value=event.event.target.value;
      var GetApiUrl=this.field.GetApi//+'?companyID='+this.Configuration.companyID+'&strColumnValue='+value;
      
      var SearchData:any={};
      //SearchData.companyID=this.Configuration.companyID.toString();
      SearchData.strColumnValue=value;
      if(this.field.ValueExpr=="dealerID"){
        SearchData.IsDealer='Y';
        //GetApiUrl=GetApiUrl+"&IsDealer=Y"
      }
      this.Configuration.GetDataWithApi(GetApiUrl)
      .subscribe((data: []) => this.DefaultValues = data,
        err => {
          this.SpinnerService.hide();
          this.apiErr = this.Configuration.getErrorMessage(err);
          this.apiErrShow = true;
        },
        () => {
          this.SpinnerService.hide();
          this.DefaultValues=JSON.parse(this.DefaultValues);
          this.field.columns=Object.keys(this.DefaultValues[0]);
          for(var i=0;i<this.field.columns.length;i++){
            if(this.field.columns[i]==this.field.ValueExpr){
              this.field.columns.splice(i,1);
            }
          }
          var opened = event.component.option("opened");
          if (opened) {
            this.field.DefaultValues= this.DefaultValues;
           }
         else {
            this.field.DefaultValues= this.DefaultValues;
            event.component.open();
          }
        });
 
    }
  }
  isSearchIncomplete(dropoDownBox){
  var value = dropoDownBox.option("value"),
      displayValue = dropoDownBox.option("displayValue"),
      text = dropoDownBox.option("text");

  text = text && text.length && text[0];
  displayValue = displayValue && displayValue.length && displayValue[0];
  
  return text !== displayValue;
  };
  onValueChanged(event){debugger
    var opened = event.component.option("opened");
    if (opened) {
      event.component.close();
    }
    this.field.selectedItems=this.group.get(this.field.ValueExpr).value;
    this.event.emit(this.field);
  }
  onItemClick(e){debugger
    this.group.get(this.field.ValueExpr).setValue(e.data[this.field.ValueExpr]);
    this.field.selectedItems=this.group.get(this.field.ValueExpr).value;
    this.field.currData=e.data;
    this.event.emit(this.field);
    
  }
  onSelectAll(e){
    this.group.get(this.field.ValueExpr).setValue(this.field.selectedItems);
  }

  onDeItemSelect(e){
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
