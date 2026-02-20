import { Configuration } from './../../../app.constants';
import { Component, OnInit } from '@angular/core';
import { CountriesService } from '../../service/countries.service';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-businesstypes-form',
  templateUrl: './businesstypes-form.component.html',
  styleUrls: ['./businesstypes-form.component.css']
})
export class BusinesstypesFormComponent implements OnInit {

  BusniessForm: FormGroup;
  UserData: any = [];
  fields: any = [];
  formValidation: any;

  MainTableData: any = [];
  ApiList: any;
  apiErr: string[];
  apiErrshow: boolean;
  deleteshow: boolean;
  msg: any;
  constructor(private fb: FormBuilder,
    public Configuration: Configuration,
    private router: Router,
    private countriesservice: CountriesService) { }

  ngOnInit() {
    this.UserData = this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/setting/Busniess/busniesstypes-detail.json')
      .subscribe((data: []) => this.fields = data,
        err => {
        },
        () => {
          this.ApiList = this.fields.ApiList;
          this.fields = this.fields.data;
          this.BusniessForm = this.Configuration.createControl(this.fb, this.UserData, this.fields, this.formValidation);

        });
  }

  onSubmit(e) {
    this.Configuration.onSubmit(this.BusniessForm, this.fields);
    this.BusniessForm.value.CompanyID = this.Configuration.CompanyID;
    this.BusniessForm.value.CreatedLoginID = this.Configuration.CreatedLoginID;
    this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi, this.BusniessForm.value)
      .subscribe(value => {
        this.msg = value.message;
      },
        err => {
          console.log(err);
          this.apiErr = this.Configuration.getErrorMessage(err);
          this.apiErrshow = true;
        })

  }
  // convenience getter for easy access to form fields
  get f() {
    return this.BusniessForm.controls;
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
    this.router.navigate(['/setting/businesstypes']);
  }
  DeleteRecord() {

  }
}