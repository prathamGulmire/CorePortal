import { PrivilegeService } from './../../services/privilege.service';
import { Configuration } from './../../../app.constants';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-privilege-form',
  templateUrl: './privilege-form.component.html',
  styleUrls: ['./privilege-form.component.css']
})
export class PrivilegeFormComponent implements OnInit {
  PrivilegeForm: FormGroup;
  privilegeData:any=[];
  fields:any=[];
  formValidation:any;
  FormBtnShow:boolean=false;
MainTableData:any=[];
  ApiList: any=[];
  tableshow:boolean=false;
  Source:any=[];
  usergroup:string;
  constructor(private fb: FormBuilder,
    public Configuration:Configuration,
   private router:Router,
    private privilegeService:PrivilegeService) { }

  ngOnInit() {debugger
    this.privilegeData=this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/systemadministration/Privilege/privilege-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{
      this.ApiList=this.fields.ApiList;
      
       this.getModulesData(this.ApiList[0].GetApi);
      this.fields=this.fields.data;
      this.PrivilegeForm = this.Configuration.createControl(this.fb,this.privilegeData,this.fields,this.formValidation);
      debugger;
       
    });
  }
  getModulesData(url){    debugger;
    this.Configuration.GetData(url)
    .subscribe((data: []) => this.MainTableData = data,
    err => {
    },
    () => {debugger;
      var tempData1:any=[];
      this.MainTableData =this.MainTableData.data;
      for(var i=0;i<this.MainTableData.length;i++){
        for(var j=0;j<this.MainTableData[i].systemProgramList.length;j++){
          tempData1=[];
          tempData1=this.MainTableData[i].systemProgramList[j];
          tempData1.module=this.MainTableData[i].module;
          tempData1.companyID=this.Configuration.CompanyID;
          tempData1.UserID=this.privilegeData.userID;
          tempData1.userName=this.privilegeData.firstName
          this.Source.push(tempData1);
        }
      }
           this.tableshow = true;
    });
  }
  onSubmit(e){debugger
    console.log(this.Source)
    this.Configuration.onSubmit(this.PrivilegeForm,this.fields);
    this.Configuration.PostData(this.ApiList[0].SaveApi,this.PrivilegeForm.value)
    .subscribe(value => {
      var msg:any=value;
    },
    err=>{
      console.log(err);
    })
  }


  onEditorPreparing(e){debugger
    if (e.parentType === "dataRow") {
     //this.Source.splice(e.row.dataIndex,1,e.row.key);
    }
  }
    // convenience getter for easy access to form fields
    get f() { 
      return this.PrivilegeForm.controls; 
    }

    //close the Form
    close(){
      this.router.navigate(['/systemadministration/privilege']);
    }
}