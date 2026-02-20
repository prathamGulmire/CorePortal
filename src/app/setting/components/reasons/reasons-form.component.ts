import { Configuration } from './../../../app.constants';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { CountriesService } from '../../service/countries.service';

@Component({
  selector: 'app-reasons-form',
  templateUrl: './reasons-form.component.html',
  styleUrls: ['./reasons-form.component.css']
})
export class ReasonsFormComponent implements OnInit {

  ReasonsForms: FormGroup;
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
    this.Configuration.GetData('assets/data/setting/Reasons/reasons-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{
      this.ApiList=this.fields.ApiList;
      this.fields=this.fields.data;
      this.ReasonsForms = this.Configuration.createControl(this.fb,this.UserData,this.fields,this.formValidation);

    });
  }
 
  onSubmit(e){
    this.Configuration.onSubmit(this.ReasonsForms,this.fields);
    this.ReasonsForms.value.CompanyID=this.Configuration.CompanyID;
    this.ReasonsForms.value.CreatedLoginID=this.Configuration.CreatedLoginID;
    this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi,this.ReasonsForms.value)
    .subscribe(value => {
      this.msg=value.message;
    },
    err=>{
      console.log(err);
      this.apiErr=this.Configuration.getErrorMessage(err);
      this.apiErrShow=true;
    })
    
  }
    // convenience getter for easy access to form fields
    get f() { 
      return this.ReasonsForms.controls; 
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
      this.router.navigate(['/setting/reasons']);
    }
    DeleteRecord(){
    
    }
}
