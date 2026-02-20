import { Component, OnInit, Input, Output ,EventEmitter} from '@angular/core';
import { Configuration } from './../../../app.constants';
import { Validators,FormControl, NgForm, FormGroup, FormBuilder} from "@angular/forms";

@Component({
  selector: 'app-column-creation',
  templateUrl: './column-creation.component.html',
  styleUrls: ['./column-creation.component.css']
})
export class ColumnCreationComponent implements OnInit {
@Input()showColoumnWindow:boolean=false;
@Input()cols:any=[];
@Output()Add:EventEmitter<any>=new EventEmitter();
@Output()Hide:EventEmitter<any>=new EventEmitter();
ColsData:any=[];
fields:any=[];
Form: FormGroup;
formValidation:any;
ColumnData:any=[];
  constructor(private fb: FormBuilder,private Configuration:Configuration) { }

  ngOnInit() {debugger
    var temp:any={};
    for(var i=0;i<this.cols.length;i++){
      if(this.cols[i].dataType=="number"){
        temp={};
        temp.FColumnId=this.cols[i].dataField;
        temp.SColumnId=this.cols[i].dataField;
        temp.FColumn=this.cols[i].caption;
        temp.SColumn=this.cols[i].caption;
        this.ColumnData.push(temp);
      }
    }
    this.fields=[
      {
           "LabelName": "Title",
            "DataType": "Textbox",
            "DefaultValues": null,
            "DisplayExpr": "Title",
            "ValueExpr": "name",
            "DataValues": null,
            "Validations": [{
              "ValidationName":"required",
              "ValidationPattern":false,
              "ValidationMessage":"Title is required"
            }],
            "GetApi":""
      },
      {
        "LabelName": "Width",
         "DataType": "Textbox",
         "DefaultValues": null,
         "DisplayExpr": "width",
         "ValueExpr": "width",
         "DataValues": null,
         "Validations": [{
          "ValidationName":"required",
          "ValidationPattern":false,
          "ValidationMessage":"Width is required"
        }],
         "GetApi":""
      },
      {
        "LabelName": "Frozen",
         "DataType": "Dropdown",
         "DefaultValues":[
                           {
                            "Frozen":"Right Frozen",
                            "FrozenId":"frozenRight"
                           },
                           {
                            "Frozen":"Left Frozen",
                            "FrozenId":"frozenLeft"
                           }],
         "DisplayExpr": "Frozen",
         "ValueExpr": "FrozenId",
         "DataValues": null,
         "Validations": null,
         "GetApi":""
      },
      {
        "LabelName": "Summary",
         "DataType": "Dropdown",
         "DefaultValues":[
                           {
                            "Summary":"Average",
                            "SummaryId":"avg"
                           },
                           {
                            "Summary":"Sum",
                            "SummaryId":"sum"
                           },
                           {
                            "Summary":"Minimum",
                            "SummaryId":"min"
                           },
                           {
                            "Summary":"Maximum",
                            "SummaryId":"max"
                           },
                           {
                            "Summary":"Count",
                            "SummaryId":"count"
                           }
                          ],
         "DisplayExpr": "Summary",
         "ValueExpr": "SummaryId",
         "DataValues": null,
         "Validations": null,
         "GetApi":""
      },
      {
        "LabelName": "First Column",
         "DataType": "Dropdown",
         "DefaultValues":this.ColumnData,
         "DisplayExpr": "FColumn",
         "ValueExpr": "FColumnId",
         "DataValues": null,
         "Validations": [{
          "ValidationName":"required",
          "ValidationPattern":false,
          "ValidationMessage":"First Column is required"
        }],
         "GetApi":""
      },
      {
        "LabelName": "Operator",
         "DataType": "Dropdown",
         "DefaultValues":[
                           {
                            "Operator":"+",
                            "OperatorId":"+"
                           },
                           {
                            "Operator":"-",
                            "OperatorId":"-"
                           },
                           {
                            "Operator":"%",
                            "OperatorId":"%"
                           },
                           {
                            "Operator":"/",
                            "OperatorId":"/"
                           },
                           {
                            "Operator":"*",
                            "OperatorId":"*"
                           }],
         "DisplayExpr": "Operator",
         "ValueExpr": "OperatorId",
         "DataValues": null,
         "Validations": [{
          "ValidationName":"required",
          "ValidationPattern":false,
          "ValidationMessage":"Operator is required"
        }],
         "GetApi":""
      },
      {
        "LabelName": "Second Column",
         "DataType": "Dropdown",
         "DefaultValues":this.ColumnData,
         "DisplayExpr": "SColumn",
         "ValueExpr": "SColumnId",
         "DataValues": null,
         "Validations": [{
          "ValidationName":"required",
          "ValidationPattern":false,
          "ValidationMessage":"Second Column is required"
        }],
         "GetApi":""
      },
   ]
   this.Form=this.Configuration.createControl(this.fb,[],this.fields,this.formValidation);
  
  }
  
  hideModal(e){
    this.showColoumnWindow=false;
    this.Hide.emit();
  }
  AddCol() {debugger
    var frozenLeft=false;
    var frozenRight=false;
    this.Configuration.onSubmit(this.Form,this.fields);
    if(this.Form.value.error==false){
      if(this.Form.value.FrozenId=="frozenLeft"){
        frozenLeft=true
     }
     if(this.Form.value.FrozenId=="frozenRight"){
       frozenRight=true
     }
     var temp:any=[]
      temp.data={
       "dataField" :this.Form.value.name,
       "caption" : this.Form.value.name,
       "width": this.Form.value.width
     }
     temp.Summary={
      "column": this.Form.value.name,
      "summaryType": this.Form.value.SummaryId
     }
     this.Add.emit(temp);
    }
  }
}
