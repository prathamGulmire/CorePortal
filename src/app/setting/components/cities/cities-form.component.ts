import { Configuration } from './../../../app.constants';
import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { CountriesService } from '../../service/countries.service';

@Component({
  selector: 'app-cities-form',
  templateUrl: './cities-form.component.html',
  styleUrls: ['./cities-form.component.css']
})
export class CitiesFormComponent implements OnInit {
  CitiesForm: FormGroup;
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
    this.Configuration.GetData('assets/data/setting/Cities/cities-detail.json')
      .subscribe((data: []) => this.fields = data,
        err => {
        },
        () => {
          this.ApiList = this.fields.ApiList;
          this.fields = this.fields.data;
          this.CitiesForm = this.Configuration.createControl(this.fb, this.UserData, this.fields, this.formValidation);

        });
  }

  onSubmit(e) {
    this.Configuration.onSubmit(this.CitiesForm, this.fields);
    this.CitiesForm.value.CompanyID = this.Configuration.CompanyID;
    this.CitiesForm.value.CreatedLoginID = this.Configuration.CreatedLoginID;
    this.Configuration.PostData(this.ApiList[0].SaveApi, this.CitiesForm.value)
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
    return this.CitiesForm.controls;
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
    this.router.navigate(['/setting/cities']);
  }
  onFileChange(event) {

    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.CitiesForm.patchValue({
        fileSource: file
      });
    }
  }
}
