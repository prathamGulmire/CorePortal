import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Configuration } from 'src/app/app.constants';
import { CompanyService } from '../../services/company.service';

@Component({
  selector: 'app-branch-form',
  templateUrl: './branch-form.component.html',
  styleUrls: ['./branch-form.component.css']
})
export class BranchFormComponent implements OnInit {
  BranchForm: FormGroup;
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
  //      this.CompanyForm=this.fb.group({
  // //        CompanyName:['',Validators.required],
  // //       ShortName:['',Validators.required],
  // //        city:['',Validators.required],
  // //        state:['',Validators.required],
  // //        country:['',Validators.required],
  // file: new FormControl('', [Validators.required]),

  // });
 
    this.CompanyData=this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/systemadministration/Branch/branch-detail.json')
    .subscribe((data:[])=>this.fields=data,
    err=>{
    },
    ()=>{
      this.ApiList=this.fields.ApiList;
      this.fields=this.fields.data;
      this. BranchForm = this.Configuration.createControl(this.fb,this.CompanyData,this.fields,this.formValidation);

    });
   
  }
  
  onSubmit(e){debugger
    this.Configuration.onSubmit(this.BranchForm,this.fields);
    this.BranchForm.value.CompanyID=this.Configuration.CompanyID;
    this.BranchForm.value.CreatedLoginID=this.Configuration.CreatedLoginID;
    this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi,this.BranchForm.value)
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
      return this.BranchForm.controls; 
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
      this.router.navigate(['/systemadministration/branch']);
    }


    onFileChange(event) {
  
      if (event.target.files.length > 0) {
        const file = event.target.files[0];
        this.BranchForm.patchValue({
          fileSource: file
        });
      }
    }
}
