import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Configuration } from 'src/app/app.constants';
import { FieldConfig } from '../../field.interface';

@Component({
  selector: 'app-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.css']
})
export class AddressComponent implements OnInit {
  @Input()field:FieldConfig;
  @Input() group:FormGroup;
  @Input() showWindow:boolean=false;
  Forms: FormGroup;
  UserData:any=[];
  fields:any=[];
  formValidation:any;
  ApiList: any;
  msg: any;
  IsLocation: boolean;
  ValueExpr: any;
  IsRequired: boolean;

  constructor(private fb: FormBuilder,private Configuration:Configuration ) { }

  ngOnInit() {
    this.Configuration.GetData('assets/data/form/Address/address-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{debugger
      this.ApiList=this.fields.ApiList;
      this.fields=this.fields.data;
      this.Forms = this.Configuration.createControl(this.fb,this.UserData,this.fields,this.formValidation);

    });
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
 
  onSubmit(e){
    this.Configuration.onSubmit(this.Forms,this.fields);
    this.Forms.value.CompanyID=this.Configuration.CompanyID;
    this.Forms.value.CreatedLoginID=this.Configuration.CreatedLoginID;
    this.Configuration.PostData(this.ApiList[0].SaveApi,this.Forms.value)
    .subscribe(value => {
      this.msg=value.message;
    },
    err=>{
      console.log(err);
     
    })
    
    
  }
    // convenience getter for easy access to form fields
    get f() { 
      return this.Forms.controls; 
    }
   
}
