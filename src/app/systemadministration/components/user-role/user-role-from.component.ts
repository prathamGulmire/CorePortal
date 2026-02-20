import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Configuration } from 'src/app/app.constants';
import { UserRoleService } from '../../services/user-role.service';

@Component({
  selector: 'app-user-role-from',
  templateUrl: './user-role-from.component.html',
  styleUrls: ['./user-role-from.component.css']
})
export class UserRoleFromComponent implements OnInit {

  UserRoleForm: FormGroup;
  UserData:any=[];
  fields:any=[];
  formValidation:any;
  MainTableColumnList:any=[
    { 
      ColumnLabel:"RoleName",
      Value:"Name"
    },
    { 
      ColumnLabel:"Parent Role",
      Value:"Name"
    },
    { 
      ColumnLabel:"Level Sequence",
      Value:"Number"
    }
]
MainTableData:any=[];
  ApiList: any;
  constructor(private fb: FormBuilder,
    public Configuration:Configuration,
   private router:Router,
    private UserroleService:UserRoleService) { }

  ngOnInit() {
    this.UserData=this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/systemadministration/User-Role/user-role-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{
      this.ApiList=this.fields.ApiList;
      this.fields=this.fields.data;
      this.UserRoleForm = this.Configuration.createControl(this.fb,this.UserData,this.fields,this.formValidation);
      //this.UserRoleForm.get("rolename").disable();
      //this.UserRoleForm.get("parentRole").disable();
      //this.UserRoleForm.get("number").disable();
    });
    this.MainTableData.Displayvalue= [{
      Name:"Manjiree Patil",
      Email:"manjiree.p@coreint.com",
      MobNo:"7465123456" 
   }]
  }
 
  onSubmit(e){
    this.Configuration.onSubmit(this.UserRoleForm,this.fields);
    this.Configuration.PostData(this.ApiList[0].SaveApi,this.UserRoleForm.value)
    .subscribe(value => {
      var msg:any=value;
    },
    err=>{
      console.log(err);
    })
    
  }
    // convenience getter for easy access to form fields
    get f() { 
      return this.UserRoleForm.controls; 
    }

    //close the Form
    close(){
      this.router.navigate(['/systemadministration/user-role']);
    }
    DeleteRecord(){
    
    }
}
