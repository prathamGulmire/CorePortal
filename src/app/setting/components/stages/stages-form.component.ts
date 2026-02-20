import { Configuration } from './../../../app.constants';
import { Component, OnInit } from '@angular/core';
import { CountriesService } from '../../service/countries.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-stages-form',
  templateUrl: './stages-form.component.html',
  styleUrls: ['./stages-form.component.css']
})
export class StagesFormComponent implements OnInit {

  StagesForm: FormGroup;
  UserData:any=[];
  fields:any=[];
  formValidation:any;
 
MainTableData:any=[];
  ApiList: any;
  deleteshow: boolean;
  msg: any;
  apiErr: string[];
  apiErrShow: boolean;
  constructor(private fb: FormBuilder,
    public Configuration:Configuration,
   private router:Router,
   private countriesservice: CountriesService ) { }

  ngOnInit() {
    this.UserData=this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/setting/Stages/stages-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{
      this.ApiList=this.fields.ApiList;
      this.fields=this.fields.data;
      this.StagesForm = this.Configuration.createControl(this.fb,this.UserData,this.fields,this.formValidation);

    });
  }
 
  onSubmit(e){
    this.Configuration.onSubmit(this.StagesForm,this.fields);
    this.StagesForm.value.CompanyID=this.Configuration.CompanyID;
    this.StagesForm.value.CreatedLoginID=this.Configuration.CreatedLoginID;
    this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi,this.StagesForm.value)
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
      return this.StagesForm.controls; 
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
      this.router.navigate(['/setting/stages']);
    }
    DeleteRecord(){
    
    }
}