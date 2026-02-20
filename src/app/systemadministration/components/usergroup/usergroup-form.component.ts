import { Configuration } from './../../../app.constants';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { UsergroupService } from '../../services/usergroup.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usergroup-form',
  templateUrl: './usergroup-form.component.html',
  styleUrls: ['./usergroup-form.component.css']
})
export class UsergroupFormComponent implements OnInit {
  UserGroupForm: FormGroup;
  UserData:any=[];
  fields:any=[];
  formValidation:any;
 
MainTableData:any=[];
  ApiList: any;
  deleteshow: boolean;
  msg: any;
  apiErr:any;
  apiErrShow:any;
  constructor(private fb: FormBuilder,
    public Configuration:Configuration,
   private router:Router,
    private UsergroupService:UsergroupService) { }

  ngOnInit() {debugger;
    this.UserData=this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/systemadministration/UserGroup/usergroup-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{
      this.ApiList=this.fields.ApiList;
      this.fields=this.fields.data;
      this.UserGroupForm = this.Configuration.createControl(this.fb,this.UserData,this.fields,this.formValidation);

    });
   
  }
  SelectionChange(e){

  }
  onSubmit(e){debugger
    this.Configuration.onSubmit(this.UserGroupForm,this.fields);
    this.UserGroupForm.value.CompanyID=this.Configuration.CompanyID;
    this.UserGroupForm.value.CreatedLoginID=this.Configuration.CreatedLoginID;
    this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi,this.UserGroupForm.value)
    .subscribe(value => {
      this.msg=value.message;
    },
    err=>{
      console.log(err);
    })
  }
    // convenience getter for easy access to form fields
    get f() { 
      return this.UserGroupForm.controls; 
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
      // to hide notifications
  onHandleNotification(){
    this.msg=null;
    this.close();
  }
    //close the Form
    close(){
      this.router.navigate(['/systemadministration/usergroup']);
    }
}

