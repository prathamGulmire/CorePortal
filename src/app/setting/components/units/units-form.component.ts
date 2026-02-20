import { Configuration } from './../../../app.constants';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { CountriesService } from '../../service/countries.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-units-form',
  templateUrl: './units-form.component.html',
  styleUrls: ['./units-form.component.css']
})
export class UnitsFormComponent implements OnInit {
  UnitsForm: FormGroup;
  UserData:any=[];
  fields:any=[];
  formValidation:any;
 
MainTableData:any=[];
  ApiList: any;
  apiErr: string[];
  apiErrShow: boolean;
  deleteshow: boolean;
  msg: any;
  constructor(private fb: FormBuilder,
    public Configuration:Configuration,
   private router:Router,
   private countriesservice: CountriesService ) { }

  ngOnInit() {
    this.UserData=this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/setting/Units/unit-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{
      this.ApiList=this.fields.ApiList;
      this.fields=this.fields.data;
      this.UnitsForm = this.Configuration.createControl(this.fb,this.UserData,this.fields,this.formValidation);

    });
  }
 
  onSubmit(e){
    this.Configuration.onSubmit(this.UnitsForm,this.fields);
    this.UnitsForm.value.CompanyID=this.Configuration.CompanyID;
    this.UnitsForm.value.CreatedLoginID=this.Configuration.CreatedLoginID;
    this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi,this.UnitsForm.value)
    .subscribe(value => {
      this.msg=value.message;
    },
    err=>{
      this.apiErr=this.Configuration.getErrorMessage(err);
      this.apiErrShow=true;
    })
    
  }
    // convenience getter for easy access to form fields
    get f() { 
      return this.UnitsForm.controls; 
    }
    ShowDelConfrimation(){
      this.deleteshow=true;
    }
    NoClick(){
      this.deleteshow=false;
    }
    YesClick(){
      this.deleteshow=false;
    }
    onHandleNotification(){
      this.msg=null;
      this.close();
    }
    //close the Form
    close(){
      this.router.navigate(['/setting/units']);
    }
    DeleteRecord(){
    
    }
}
