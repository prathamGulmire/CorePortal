/*  Primary owner : Manjiree Patil  Date : 26/June/2020 */
import { Component, OnInit} from '@angular/core';
import{Configuration}from './../../../app.constants';
import {  FormGroup, FormBuilder} from "@angular/forms";
import{UserService}from './../../services/user.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent implements OnInit {
  UserForm: FormGroup;
  CompanyData:any=[];
  fields:any=[];
  formValidation:any;
  cols:any;
  ApiList: any;
  deleteshow:boolean=false;
  msg: any;
  apiErr:any;
  apiErrShow: boolean=false;
  constructor(private fb: FormBuilder,
    public Configuration:Configuration,
   private router:Router,
    private UserService:UserService) { }

  ngOnInit() {debugger
    this.CompanyData=this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/systemadministration/User/user-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{
      this.ApiList=this.fields.ApiList;
      this.fields=this.fields.data;
      this. UserForm = this.Configuration.createControl(this.fb,this.CompanyData,this.fields,this.formValidation);
       
      if(  this.UserForm.get("userGroupID").value =="1") 
        {
          this.UserForm.get("CourseId").disable();
          this.UserForm.get("SubjectId").disable();            
        } 
        else
        {          
          this.UserForm.get("CourseId").enable();
          this.UserForm.get("SubjectId").enable();
        }
        
    });
   
  }
  
  onSubmit(e){debugger
    this.Configuration.onSubmit(this.UserForm,this.fields);
    if(this.UserForm.value.error==false){
    //  this.UserForm.value.Profilepic="sk";
      this.UserForm.value.CompanyID=this.Configuration.CompanyID;
      this.UserForm.value.CreatedLoginID=this.Configuration.CreatedLoginID;
      
      if(this.UserForm.get("userGroupID").value=="2")
      {        
        if(this.UserForm.get("CourseId").value==null || this.UserForm.get("CourseId").value==undefined || this.UserForm.get("CourseId").value=="0" )
        {
          alert("Select Course");
          return;
        }
        if(this.UserForm.get("SubjectId").value==null || this.UserForm.get("SubjectId").value==undefined || this.UserForm.get("SubjectId").value=="0" )
        {
          alert("Select Subject");
          return;
        }
      }  
      this.Configuration.PostData(this.ApiList[0].SaveApi,this.UserForm.value)
      .subscribe(value => {
       this.msg=value.message;
      },
      err=>{
        this.apiErr=this.Configuration.getErrorMessage(err);
        this.apiErrShow=true;
      })
    }
   // return this.router.navigate[('/systemadministration/company')];
  }
    // convenience getter for easy access to form fields
    get f() { 
      return this.UserForm.controls; 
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
      this.router.navigate(['/systemadministration/user']);
    }


    onFileChange(event) {
  
      if (event.target.files.length > 0) {
        const file = event.target.files[0];
        this.UserForm.patchValue({
          fileSource: file
        });
      }
    }

    SelectionChange(data){debugger
      
      if(data.ValueExpr=="userGroupID"){
        if(  this.UserForm.get("userGroupID").value =="1") 
        {
          this.UserForm.get("CourseId").disable();
          this.UserForm.get("SubjectId").disable();            
        } 
        else
        {          
          this.UserForm.get("CourseId").enable();
          this.UserForm.get("SubjectId").enable();
        }
      }       
    }

}
