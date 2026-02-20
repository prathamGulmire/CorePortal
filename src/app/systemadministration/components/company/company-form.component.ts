import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Configuration } from 'src/app/app.constants';
import { Router } from '@angular/router';
import { CompanyService } from '../../services/company.service';


@Component({
  selector: 'app-company-form',
  templateUrl: './company-form.component.html',
  styleUrls: ['./company-form.component.css']
})
export class CompanyFormComponent implements OnInit {
  CompanyForm: FormGroup;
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
    private companyservice:CompanyService) { }

  ngOnInit() {debugger
    this.CompanyData=this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/systemadministration/Company/company-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{
      this.ApiList=this.fields.ApiList;
      this.fields=this.fields.data;
      this. CompanyForm = this.Configuration.createControl(this.fb,this.CompanyData,this.fields,this.formValidation);

    });
   
  }
  
  onSubmit(e){debugger
    this.Configuration.onSubmit(this.CompanyForm,this.fields);
    this.CompanyForm.value.addressLine1="ss";
   // this.CompanyForm.value.CompanyID=this.Configuration.CompanyID;
    this.CompanyForm.value.CreatedLoginID=this.Configuration.CreatedLoginID;
    this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi,this.CompanyForm.value)
    .subscribe(value => {
     this.msg=value.message;
    },
    err=>{
      this.apiErr=this.Configuration.getErrorMessage(err);
      this.apiErrShow=true;
    })
   // return this.router.navigate[('/systemadministration/company')];
  }
    // convenience getter for easy access to form fields
    get f() { 
      return this.CompanyForm.controls; 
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
      this.router.navigate(['/systemadministration/company']);
    }


    onFileChange(event) {
  
      if (event.target.files.length > 0) {
        const file = event.target.files[0];
        this.CompanyForm.patchValue({
          fileSource: file
        });
      }
    }
}
