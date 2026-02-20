import { Configuration } from './../../../app.constants';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CountriesService } from '../../service/countries.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-states-form',
  templateUrl: './states-form.component.html',
  styleUrls: ['./states-form.component.css']
})
export class StatesFormComponent implements OnInit {
  StatesForm: FormGroup;
  UserData: any = [];
  fields: any = [];
  formValidation: any;
  ApiList: any;
  apiErr: string[];
  apiErrShow: boolean;
  deleteshow: boolean;
  msg: any;
  constructor(private fb: FormBuilder,
    public Configuration: Configuration,
    private router: Router,
    private countriesservice: CountriesService) { }

  ngOnInit() {
    this.UserData = this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/setting/States/states-detail.json')
      .subscribe((data: []) => this.fields = data,
        err => {
        },
        () => {
          this.ApiList = this.fields.ApiList;
          this.fields = this.fields.data;
          this.StatesForm = this.Configuration.createControl(this.fb, this.UserData, this.fields, this.formValidation);

        });
  }

  onSubmit(e) {
    this.Configuration.onSubmit(this.StatesForm, this.fields);
    this.StatesForm.value.CompanyID = this.Configuration.CompanyID;
    this.StatesForm.value.CreatedLoginID = this.Configuration.CreatedLoginID;
    this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi, this.StatesForm.value)
      .subscribe(value => {
        this.msg = value.message;
      },
        err => {
          this.apiErr = this.Configuration.getErrorMessage(err);
          this.apiErrShow = true;
        })
    // return this.router.navigate[('/systemadministration/company')];
  }
  // convenience getter for easy access to form fields
  get f() {
    return this.StatesForm.controls;
  }
  ShowDelConfrimation() {
    this.deleteshow = true;
  }
  NoClick() {
    this.deleteshow = false;
  }
  YesClick() {
    this.deleteshow = false;
  }
  onHandleNotification() {
    this.msg = null;
    this.close();
  }
  //close the Form
  close() {
    this.router.navigate(['/setting/states']);
  }
  onFileChange(event) {

    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.StatesForm.patchValue({
        fileSource: file
      });
    }
  }
}
