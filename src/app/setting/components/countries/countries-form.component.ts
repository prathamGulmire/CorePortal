import { Configuration } from '../../../app.constants';
import { NgxSpinnerService } from 'ngx-spinner';
import { ExportdataService } from '../../../shared/services/exportdata.service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CompanyService } from 'src/app/systemadministration/services/company.service';
import { CountriesService } from '../../service/countries.service';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-countries-form',
  templateUrl: './countries-form.component.html',
  styleUrls: ['./countries-form.component.css']
})
export class CountriesformComponent implements OnInit {
  CountriesForm: FormGroup;
  UserData: any = [];
  fields: any = [];
  formValidation: any;

  MainTableData: any = [];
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
    this.Configuration.GetData('assets/data/setting/Countries/countries-detail.json')
      .subscribe((data: []) => this.fields = data,
        err => {
        },
        () => {
          this.ApiList = this.fields.ApiList;
          this.fields = this.fields.data;
          this.CountriesForm = this.Configuration.createControl(this.fb, this.UserData, this.fields, this.formValidation);
        });
  }

  onSubmit(e) {
    debugger;
    this.Configuration.onSubmit(this.CountriesForm, this.fields);
    this.CountriesForm.value.CompanyID = this.Configuration.CompanyID;
    this.CountriesForm.value.CreatedLoginID = this.Configuration.CreatedLoginID;
    this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi, this.CountriesForm.value)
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
    return this.CountriesForm.controls;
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
  //
  //close the Form
  close() {
    this.router.navigate(['/setting/countries']);
  }
  DeleteRecord() {

  }
}


