import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Configuration } from 'src/app/app.constants';
import { CountriesService } from '../../service/countries.service';

@Component({
  selector: 'app-area-form',
  templateUrl: './area-form.component.html',
  styleUrls: ['./area-form.component.css']
})
export class AreaFormComponent implements OnInit {

  AreaForm: FormGroup;
  UserData: any = [];
  fields: any = [];
  formValidation: any;

  MainTableData: any = [];
  ApiList: any;
  deleteshow: boolean;
  msg: any;
  apiErr: string[];
  apiErrShow: boolean;
  constructor(private fb: FormBuilder,
    public Configuration: Configuration,
    private router: Router,
    private countriesservice: CountriesService) { }

  ngOnInit() {
    this.UserData = this.Configuration.localstorage;
    this.Configuration.GetData('assets/data/setting/Area/area-detail.json')
      .subscribe((data: []) => this.fields = data,
        err => {
        },
        () => {
          this.ApiList = this.fields.ApiList;
          this.fields = this.fields.data;
          this.AreaForm = this.Configuration.createControl(this.fb, this.UserData, this.fields, this.formValidation);

        });
  }

  onSubmit(e) {
    this.Configuration.onSubmit(this.AreaForm, this.fields);
    this.Configuration.PostData(this.ApiList[0].SaveApi, this.AreaForm.value)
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
    return this.AreaForm.controls;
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
    this.router.navigate(['/setting/area']);
  }


  onFileChange(event) {

    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.AreaForm.patchValue({
        fileSource: file
      });
    }
  }
}
