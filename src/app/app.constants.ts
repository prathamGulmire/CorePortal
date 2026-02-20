import { Injectable } from '@angular/core';
import { AppConfigService } from './app-config.service';
import { Router, NavigationEnd } from '@angular/router';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { formatDate } from '@angular/common';
import { Observable } from 'rxjs';
declare var $: any;

@Injectable()
export class Configuration {
  public server = '';
  public apiUrl = '';
  public serverWithApiUrl = this.server + this.apiUrl;
  public email;
  public perPagesize: number;
  public localstorage: any = [];
  public CreatedLoginID = 2;
  public UpdatedLoginID = 2;
  public CompanyID = 1;
  public LogoPath = '';
  public ClientTitle = '';
  public ApplicationTitle = '';
  public ApplicationTitleInDevngari = '';
  public UniversityImgPath = '';
  public AppLogoPath = '';
  public mySettings;
  public errormsg = [];
  public showalert = false;
  public LoginId = '';
  mySubscription: any;
  public Logo1 = '';
  public Logo2 = '';

  public months: any = [];
  public UserName: string;
  public isLoadIndicatorVisible = false;
  public Password: string;
  public systemModuleList: any = [];
  public CurrentForm: any = '';
  public isCreate: any = '';
  public isUpdate: any = '';
  public isDelete: any = '';
  public isViewOnly: any = '';
  public FormMode: any = '';
  public FinancialYr: any;
  public LoginDatetime: any;
  public ACInstnceID: number = 0;
  Object: any = [];
  autoList: any;
  FilterList: any = [];
  filterdata: any = [];
  filterContent: any = [];
  // public CollegeID: number = 1;
  public Collegenm: string;
  public CaptionData: any;
  public apiHeader = new HttpHeaders();

  WebApiUrl: 'https://gcektestapi.core-campus.in/';
  //WebApiUrl: 'http://192.168.0.253:90/',
  //WebApiUrl: 'http://35.200.230.132:8081/',
  //WebApiUrl: 'http://202.62.85.194/',
  ExportToExcelUrl: '';
  ExportToWordUrl: '';
  ExportToPdfUrl: '';
  LoggedUserId: 0;
  //ExamInstanceID: 1,
  UserRights: [];
  CompanyId: 0;
  CompanyName: 'Integrated University Management System';
  CollegeID: 0;
  AcdYrID: 0;
  ConvocationID: 0;
  ConvocationYear: 0;
  PrevAdmNo: 0;
  StudentApprovalData: [];
  YrName: 2018;
  CollegeCatName: '';
  college_name1: '';
  MngtTypID: 0;
  ExamInstID: 1;
  AcademicInstanceID: 0;
  SysUsrGrpID: 0;
  SeqNo: 0;
  DistrictIDs: '';
  PaymentUrl: 'http://localhost:49288/CollegePaymentStart.aspx';
  QRString: 'http://192.168.1.98/#!/StudentOnlineRequest/VerifySign/';
  DigiSign: 'http://192.168.1.98:84/sign/Index?PDFFileName=';
  NRApproval: 'http://localhost:53254/sign/Index1?prnno=';
  PreZoneDigiSign: 'http://localhost:53254/sign/PreZone?';
  LoadingImage: '../../../contents/img/loading.gif';

  LoginName: "";
  TypeFlag: any;
  CoreUser: any;
  userName: any;
  ColCode: any;
  PWD: any;
  HODFlag: any;

  QPpwd: 'TSBIE@321';
  QPUname: 'admin';
  QPEnPwd: '123456';

  UniversityName: any;
  UniversityNameRegional: "एबीसी विद्यापीठ";
  UniversityNameEnglish: "ABC University";

  PhotoSignatureCompFlag: any;
  PrevEducationCompFlag: any;
  SocialReservationCompFlag: any;
  SubjectCompFlag: any;
  CommonDocumentCompFlag: any;

  languageEnglish: any = [];
  languageMarathi: any = [];
  FooterNote: any = [];
  FooterNoteRegional: "© 2019 विद्यापीठ प्रवेश व परीक्षा व्यवस्थापन प्रणाली";
  FooterNoteEnglish: "Powered By Core-Campus ©2020";

  RouteList: [];
  WeeklyOffDay: 0;
  ExaminerWeeklyWorkLoadLimit: 20;
  SubjectWeeklyWorkLoadLimit: 6;
  UserFullName: "";
  Photopath: "";
  warning: "warning";
  danger: "danger";
  success: "success";

  ValidationPattern: any = [
    {
      ValidationType: "Email",
      ValidationPattern: "^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$"
    },
    {
      ValidationType: "Number",
      ValidationPattern: /^-?(0|[1-9]\d*)?$/
    },
    {
      ValidationType: "Decimal",
      ValidationPattern: /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/
    },
    {
      ValidationType: "String",
      ValidationPattern: "[A-Za-z ]{1,32}"
    },
    {
      ValidationType: "MobileNumber",
      ValidationPattern: "((\\+91-?)|0)?[0-9]{10}$"
    },
    {
      ValidationType: "url",
      ValidationPattern: "(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})"
    },
    {
      ValidationType: "GSTNo",
      ValidationPattern: "^([0][1-9]|[1-2][0-9]|[3][0-7])([a-zA-Z]{5}[0-9]{4}[a-zA-Z]{1}[1-9a-zA-Z]{1}[zZ]{1}[0-9a-zA-Z]{1})+$"
    },
    {
      ValidationType: "Address",
      ValidationPattern: "[A-Za-z0-9'\.\-\s\,]"
    },
    {
      ValidationType: "Password",
      ValidationPattern: "(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
    }
  ]

  public LanguageLabel = [];
  public SelectedLanguage = "";
  public BudgetExcessFlag = "";
  public DailyCashLimitAllowFlag = "";

  constructor(private appConfigService: AppConfigService, private router: Router, private http: HttpClient) {
    this.server = this.appConfigService.server;
    this.apiUrl = this.appConfigService.apiUrl;
    this.serverWithApiUrl = this.appConfigService.serverWithApiUrl;
    this.email = this.appConfigService.email;
    this.LogoPath = this.appConfigService.LogoPath;
    this.ClientTitle = this.appConfigService.ClientTitle;
    this.ApplicationTitle = this.appConfigService.ApplicationTitle;
    this.ApplicationTitleInDevngari = this.appConfigService.ApplicationTitleInDevngari;
    this.UniversityImgPath = this.appConfigService.UniversityImgPath;
    this.AppLogoPath = this.appConfigService.AppLogoPath;
    this.mySettings = this.appConfigService.mySettings;
    this.perPagesize = this.mySettings.pager.perPage;
    this.months = this.appConfigService.months;
    this.CompanyID = this.appConfigService.CompanyID;
    this.Logo1 = this.appConfigService.Logo1;
    this.Logo2 = this.appConfigService.Logo2;
    this.LanguageLabel = [];
    this.months = this.appConfigService.months;
    this.FinancialYr = this.appConfigService.FinancialYr;
    this.ACInstnceID = this.appConfigService.ACInstnceID;
    this.CollegeID = this.appConfigService.CollegeID;
    this.Collegenm = this.appConfigService.Collegenm;
    this.CaptionData = this.appConfigService.CaptionData;
    this.LoginDatetime = this.appConfigService.LoginDatetime;
    this.BudgetExcessFlag = this.appConfigService.BudgetExcessFlag;
    this.DailyCashLimitAllowFlag = this.appConfigService.DailyCashLimitAllowFlag;
  }

  public RefershOnMenuClick() {
    this.router.routeReuseStrategy.shouldReuseRoute = function () {
      return false;
    };

    this.mySubscription = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        // Trick the Router into believing it's last link wasn't previously loaded
        this.router.navigated = false;
      }
    });
  }

  public ModalDragFunction() {
    $(document).ready(function () {
      let modalContent: any = $('.modal-content');
      let modalHeader = $('.modal-header');
      modalHeader.addClass('cursor-all-scroll');
      modalContent.draggable({
        handle: '.modal-header'
      });

    });
  }

  getErrorMessage(err: HttpErrorResponse): string[] {
    var errorMessages: any = [];
    var msg: any = {};
    if (err.error) {
      if (err.error.message != undefined) {
        msg.code = 404;
        msg.message = err.error.message;
        errorMessages.push(msg);
      }
      else {
        msg.code = 500;
        msg.message = "Error Occured !!!";
        errorMessages.push(msg);
      }

    }
    if (errorMessages.length == 0) {
      msg.code = 500;
      msg.message = "Error Occured !!!";
      errorMessages.push(msg);
    }
    errorMessages = errorMessages[0];
    if (errorMessages.code == 500) {
      errorMessages.errorShow = true;
    }
    else {
      errorMessages.errorShow = false;
    }
    return errorMessages;
  }

  getErrorMessageCustom(err: string): string[] {
    var errorMessages: any = [];
    var msg: any = {};
    msg.code = 500;
    msg.message = err;
    errorMessages.push(msg);
    errorMessages = errorMessages[0];
    if (errorMessages.code == 500) {
      errorMessages.errorShow = true;
    }
    else {
      errorMessages.errorShow = false;
    }
    return errorMessages;
  }

  /* # to create control dynamically by given control list */
  createControl(fb, Data, fields, formValidation) {

    const group = fb.group({});
    Data.ID = [];
    if (fields.length > 0) {
      /* # settings for select and autocomplete control */
      this.SetSettings(fields, Data);
    }

    /* #Creating form group for each control in the field */
    fields.forEach(field => {
      field.searchtext = "";

      if (field.Validations != null && field.Validations != undefined) {
        var NewValidations = field.Validations;
        field.Validations = [];
        for (var k = 0; k < NewValidations.length; k++) {
          formValidation = [];
          if (NewValidations[k].ValidationPattern == true) {
            var patternData = this.ValidationPattern.filter
              (x => x.ValidationType == NewValidations[k].ValidationType);
            patternData = patternData[0];
            formValidation.validator = Validators.pattern(patternData.ValidationPattern);
            formValidation.name = "pattern";
          }
          else {
            formValidation.name = 'required';
            formValidation.validator = Validators.required;
          }
          formValidation.message = NewValidations[k].ValidationMessage;
          field.Validations.push(formValidation);
        }
      }
      const control = fb.control(
        Data[field.ValueExpr],

        /* #binding validation to each control specified */
        this.bindValidations(field.Validations || [])
      );
      if (this.isUpdate == "N") {
        control.disable();
      }
      else if (field.ValueExpr == "isActive" && this.isDelete == "N") {
        control.disable();
      }
      else {
        control.enable();
      }
      if (field.disabled) {
        control.disable();
      }
      else {
        control.enable();
      }
      /* adding each control to the group */
      group.addControl(field.ValueExpr, control);
    });
    if (Data.key != undefined) {
      group.key = Data.key;
    }
    else {
      group.key = 0;
    }
    return group;
  }

  /* # settings for select and autocomplete control */
  SetSettings(fields, Data) {
    var Object;
    for (var i = 0; i < fields.length; i++) {
      if (fields[i].DataType == "Dropdown") {
        Object = [];
        Object = fields[i];
        Object.selectedItems = undefined;
        Object.DisplayValue = '';
        if (Object.DefaultValues == null ||
          Object.DefaultValues == undefined) {
          Object.DefaultValues = [];
        }
        for (var j = 0; j < Object.DefaultValues.length; j++) {
          var select = [];
          /*   if(Data[Object.ValueExpr]!=undefined && Data[Object.ValueExpr]!=null &&
              Data[Object.ValueExpr]!=""){
              if(Data[Object.ValueExpr].toString()==Object.DefaultValues[j][Object.ValueExpr].toString()){
                select=Object.DefaultValues[j];
                Object.selectedItems.push(select);
                Data[Object.ValueExpr]=""
                Data[Object.ValueExpr]=select;
              }
            } */

        }
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
        Object.settings = {
          singleSelection: true,
          text: "Select",
          enableSearchFilter: true,
          enableFilterSelectAll: false,
          primaryKey: Object.ValueExpr,
          labelKey: Object.DisplayExpr,
          autoPosition: false,
          position: "bottom"
        };
        if (Data[Object.ValueExpr] != undefined &&
          Data[Object.ValueExpr] != null &&
          Object.DefaultValues.length == 0) {
          var temp: any = {};
          temp[Object.ValueExpr] = Data[Object.ValueExpr];
          temp[Object.DisplayExpr] = Data[Object.DisplayExpr];
          Object.DefaultValues.push(temp);

        }
        if (Data[Object.ValueExpr] != undefined &&
          Data[Object.ValueExpr] != null) {
          Object.selectedItems = Data[Object.ValueExpr];
        }
      }
      else if (fields[i].DataType == "AutocompleteGrid") {
        Object = []
        Object = fields[i];
        Object.selectedItems = undefined;
        Object.DisplayValue = '';
        Object.DefaultValues = [];
        Object.selectedItemsText = "";
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
        // #settings for the angular2-multiselect control #
        Object.settings = {
          singleSelection: true,
          text: "Select",
          classes: "myclass custom-class",
          enableSearchFilter: true,
          primaryKey: Object.ValueExpr,
          labelKey: Object.DisplayExpr,
          noDataLabel: "",
          autoPosition: false,
          position: "bottom"
        };
        if (Data[Object.ValueExpr] != undefined &&
          Data[Object.ValueExpr] != null) {
          Object.columns = [];
          Object.columns.push(Object.DisplayExpr);
          var temp: any = {};
          temp[Object.ValueExpr] = Data[Object.ValueExpr];
          temp[Object.DisplayExpr] = Data[Object.DisplayExpr];
          Object.DefaultValues.push(temp);
          Object.selectedItems = Data[Object.ValueExpr];
        }
      }
      else if (fields[i].DataType == "Autocomplete") {
        Object = []
        Object = fields[i];
        Object.selectedItems = undefined;
        Object.DisplayValue = '';
        Object.DefaultValues = [];
        Object.selectedItemsText = "";
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
        // #settings for the angular2-multiselect control #
        Object.settings = {
          singleSelection: true,
          text: "Select",
          classes: "myclass custom-class",
          enableSearchFilter: true,
          primaryKey: Object.ValueExpr,
          labelKey: Object.DisplayExpr,
          noDataLabel: "",
          autoPosition: false,
          position: "bottom"
        };
        if (Data[Object.ValueExpr] != undefined &&
          Data[Object.ValueExpr] != null) {
          Object.columns = [];
          Object.columns.push(Object.DisplayExpr);
          var temp: any = {};
          temp[Object.ValueExpr] = Data[Object.ValueExpr];
          temp[Object.DisplayExpr] = Data[Object.DisplayExpr];
          Object.DefaultValues.push(temp);
          Object.selectedItems = Data[Object.ValueExpr];
        }
      }
      else if (fields[i].DataType == "Date") {
        ;
        Object = []
        Object = fields[i];
        Object.DefaultValues = [];
        Object.DisplayValue = '';
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
        if (Data[Object.ValueExpr] != undefined && Data[Object.ValueExpr] != null && Data[Object.ValueExpr] != "") {
          Object.DefaultValues = new Date(Data[Object.ValueExpr]);
        }
        else {
          Object.DefaultValues = new Date();
        }
        Data[Object.ValueExpr] = Object.DefaultValues;
      }
      else if (fields[i].DataType == "RadioButton") {
        Object = []
        Object = fields[i];
        Object.DisplayValue = '';
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
      }
      else if (fields[i].DataType == "CheckBox") {
        Object = []
        Object = fields[i];
        Object.DisplayValue = '';
        if (typeof Object.DefaultValues == "string") {
          Object.DefaultValues = Object.DefaultValues.split("|");
          for (var m = 0; m < Object.DefaultValues.length; m++) {
            var obj = Object.DefaultValues[m];
            var obj1 = obj.split(":");
            Object.DefaultValues[m] = [];
            Object.DefaultValues[m].name = obj1[1];
            Object.DefaultValues[m].Actualvalue = obj1[0];
            Object.DefaultValues[m].value = obj1[0] + '-' + fields[i].ValueExpr;

            if (Data[Object.ValueExpr] == "Y") {
              Data[Object.ValueExpr] = true;
              Object.DisplayValue = "Yes";
            }
            if (Data[Object.ValueExpr] == "N") {
              Data[Object.ValueExpr] = false;
              Object.DisplayValue = "No";
            }
            else {
              if (Data[Object.ValueExpr] != undefined) {
                if (Data[Object.ValueExpr].toString() == Object.DefaultValues[m].Actualvalue.toString()) {
                  Data[Object.ValueExpr] = '';
                  Data[Object.ValueExpr] = Object.DefaultValues[m].value;
                }
              }
            }
          }
        }
        if (typeof Object.DataValues == "string") {
          Object.DataValues = Object.DataValues.split("|");
          for (var m = 0; m < Object.DataValues.length; m++) {
            var obj = Object.DataValues[m];
            var obj1 = obj.split(":");
            Object.DataValues[m] = [];
            Object.DataValues[m].Apivalue = obj1[0];
            Object.DataValues[m].Actualvalue = obj1[1];
            Object.DataValues[m].value = obj1[0] + '-' + fields[i].ValueExpr;
          }
        }
        if ((Data[Object.ValueExpr] == null || Data[Object.ValueExpr] == undefined)
          && Object.DefaultValues != undefined && Object.DefaultValues.length > 0) {
          Data[Object.ValueExpr] = Object.DefaultValues[0].Actualvalue;
        }
        if (Data[Object.ValueExpr] == "Y") {
          Data[Object.ValueExpr] = true;
          Object.DisplayValue = "Yes";
        }
        if (Data[Object.ValueExpr] == "N") {
          Data[Object.ValueExpr] = false;
          Object.DisplayValue = "No";
        }

      }
      else if (fields[i].DataType == "MultiselectDropdown") {
        Object = []
        Object = fields[i];
        Object.selectedItems = [];
        Object.DisplayValue = '';
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
        if (Data[Object.ValueExpr] != undefined &&
          Data[Object.ValueExpr] != null) {
          if (typeof Data[Object.ValueExpr] == "string") {
            Data[Object.ValueExpr] = Data[Object.ValueExpr].split(",");
          }
          if (Object.DefaultValues == null || Object.DefaultValues.length == 0) {

          }
          Object.selectedItems = Data[Object.ValueExpr];
        }
        else {
          Data[Object.ValueExpr] = [];
        }

        Object.settings = {
          singleSelection: false,
          text: "Select",
          enableSearchFilter: true,
          enableFilterSelectAll: false,
          primaryKey: Object.ValueExpr,
          labelKey: Object.DisplayExpr,
          autoPosition: false,
          position: "bottom"
        };

      }
      else if (fields[i].DataType == "TreeView") {
        Object = []
        Object = fields[i];
        Object.selectedItems = [];
        /*  Object.settings = TreeviewConfig.create({
           hasAllCheckBox: false,
           hasFilter: true,
           hasCollapseExpand: false,
           decoupleChildFromParent: false,
           maxHeight: 200
       }); */
        Object.DefaultValues = [];
      }
      else if (fields[i].DataType == "Textarea") {
        Object = []
        Object = fields[i];
        Object.DisplayValue = '';
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
      }
      else if (fields[i].DataType == "Textbox") {
        Object = []
        Object = fields[i];
        Object.DisplayValue = '';
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
      }
      else if (fields[i].DataType == "NumberBox") {
        Object = []
        Object = fields[i];
        Object.DisplayValue = '';
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
      }
      else if (fields[i].DataType == "Label") {
        Object = []
        Object = fields[i];
        if (Data[Object.DisplayExpr] != undefined) {
          Object.DisplayValue = Data[Object.DisplayExpr];
        }
      }
    }
  }

  /* #binding validation to each control specified */
  bindValidations(validations: any) {
    if (validations.length > 0) {
      const validList = [];
      validations.forEach(valid => {
        validList.push(valid.validator);
      });
      return Validators.compose(validList);
    }
    return null;
  }

  //to check all field on the form are valid or not
  validateAllFormFields(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      control.markAsTouched({ onlySelf: true });
    });
    var returnstatus = true;
    Object.keys(formGroup.controls).forEach(field1 => {
      const control1 = formGroup.get(field1);
      if (control1.errors != null || control1.errors != undefined) {
        // if(!control1.errors.pattern){
        returnstatus = false;
        // }
      };
    });
    return returnstatus;
  }

  //to save the record
  onSubmit(form, fields, DisplayData = []) {
    debugger
    if (this.validateAllFormFields(form)) {
      form.value = form.getRawValue();
      DisplayData = form.getRawValue();
      form.value.error = false;
      for (var i = 0; i < fields.length; i++) {
        var data = fields[i];
        data.DisplayValue = '';
        if (data.ValueExpr == "isActive" && this.isDelete == "N") {
          form.value[data.ValueExpr] = "Y";
          DisplayData[data.DisplayExpr] = "Yes"
        }
        if (data.DataType == "Dropdown") {
          if (data.selectedItems != undefined) {
            data.DisplayValue = '';
            DisplayData[data.DisplayExpr] = '';
            for (var m = 0; m < data.DefaultValues.length; m++) {
              if (data.selectedItems == data.DefaultValues[m][data.ValueExpr]) {
                DisplayData[data.DisplayExpr] = data.DefaultValues[m][data.DisplayExpr];
                data.DisplayValue = data.DefaultValues[m][data.DisplayExpr];
              }
            }
          }
        }
        else if (data.DataType == "Autocomplete") {
          var Autolist = [];
          form.value[data.ValueExpr] = [];
          for (var k = 0; k < data.selectedItems.length; k++) {
            Autolist = [];
            Autolist = data.selectedItems[k][data.ValueExpr];
            form.value[data.ValueExpr].push(Autolist);
          }
        }
        else if (data.DataType == "AutocompleteGrid") {
          if (data.selectedItems != undefined) {
            data.DisplayValue = '';
            for (var m = 0; m < data.DefaultValues.length; m++) {
              if (data.selectedItems == data.DefaultValues[m][data.ValueExpr]) {
                DisplayData[data.DisplayExpr] = data.DefaultValues[m][data.DisplayExpr];
                data.DisplayValue = data.DefaultValues[m][data.DisplayExpr];
              }
            }
          }
        }
        else if (data.DataType == "MultiselectDropdown") {
          if (data.selectedItems != undefined) {
            data.DisplayValue = '';
            for (var n = 0; n < data.selectedItems.length; n++) {
              for (var m = 0; m < data.DefaultValues.length; m++) {
                if (data.selectedItems[n] == data.DefaultValues[m][data.ValueExpr]) {
                  if (data.DisplayValue == "") {
                    data.DisplayValue = data.DefaultValues[m][data.DisplayExpr];

                  }
                  else {
                    data.DisplayValue = data.DisplayValue + "," + data.DefaultValues[m][data.DisplayExpr];
                  }
                }
                DisplayData[data.DisplayExpr] = data.DisplayValue;
              }
            }
            form.value[data.ValueExpr] = form.value[data.ValueExpr].join();
          }
        }
        else if (data.DataType == "Date") {
          DisplayData[data.DisplayExpr] = '';
          if (data.DefaultValues != [] && data.DefaultValues != undefined && data.DefaultValues != "") {
            var date = formatDate(data.DefaultValues, 'dd/MMM/yyyy', 'en');
            var date1 = new Date(date).toISOString();
            form.value[data.ValueExpr] = '';
            form.value[data.ValueExpr] = date1;
            data.DisplayValue = date;
            DisplayData[data.DisplayExpr] = date;
          }
          else {
            data.DefaultValues = null;
            form.value[data.ValueExpr] = null;
          }
        }
        else if (data.DataType == "RadioButton") {
          DisplayData[data.DisplayExpr] = '';
          for (var z = 0; z < data.DefaultValues.length; z++) {
            if (data.DefaultValues[z].value == form.value[data.ValueExpr]) {
              form.value[data.ValueExpr] = '';
              form.value[data.ValueExpr] = data.DefaultValues[z].Actualvalue;
              data.DisplayValue = data.DataValues[z].value;
              DisplayData[data.DisplayExpr] = data.DataValues[z].value;;
            }
          }
        }
        else if (data.DataType == "CheckBox") {
          if (form.value[data.ValueExpr] != undefined) {
            for (var z = 0; z < data.DataValues.length; z++) {
              if (data.DataValues[z].Actualvalue == form.value[data.ValueExpr].toString()) {
                form.value[data.ValueExpr] = '';
                form.value[data.ValueExpr] = data.DataValues[z].Apivalue;
                if (data.DataValues[z].Apivalue == "Y") {
                  data.DisplayValue = "Yes";
                  DisplayData[data.DisplayExpr] = "Yes";
                }
                else {
                  form.value[data.ValueExpr] = 'N'
                  data.DisplayValue = "No";
                  DisplayData[data.DisplayExpr] = "No";
                }
              }
            }
          }
        }
        else if (data.DataType == "FileUpload") {
          const formData = new FormData();
          formData.append('file', form.get(data.ValueExpr).value);
          form.value[data.ValueExpr] = formData;
        }
        else if (data.DataType == "Textbox") {
          if (form.value[data.ValueExpr] != undefined) {
            data.DisplayValue = form.value[data.ValueExpr];
            DisplayData[data.DisplayExpr] = form.value[data.ValueExpr];
          }
        }
        else if (data.DataType == "Textarea") {
          if (form.value[data.ValueExpr] != undefined) {
            data.DisplayValue = form.value[data.ValueExpr];
            DisplayData[data.DisplayExpr] = form.value[data.ValueExpr];
          }
        }
        data = [];
      }

    }
    else {
      form.value.error = true;
    }
  }

  public summaryForGender(cells: string[]) {
    debugger
    const males = cells.filter(cell => cell === 'male').length;
    const females = cells.filter(cell => cell === 'female').length;

    return `males: ${males}, females: ${females}`;
  }

  public Average(cells: number[]): number {
    debugger
    const filteredCells = cells.filter(cell => !!cell);
    return filteredCells.reduce((sum, cell) => (sum += cell), 0) / filteredCells.length;
  }

  public Sum(cells: number[]): number {
    const filteredCells = cells.filter(cell => !!cell);
    return filteredCells.reduce((sum, cell) => (sum += cell), 0);
  }

  public GetDataWithApi(jsonURL): Observable<any> {
    debugger
    return this.http.get(this.serverWithApiUrl + jsonURL);
  }

  public GetData(jsonURL): Observable<any> {
    debugger
    return this.http.get(jsonURL);
  }

  public PostDataWithApi(jsonURL, data): Observable<any> {
    debugger
    return this.http.post(this.serverWithApiUrl + jsonURL, data);
  }

  public PostData(jsonURL, data): Observable<any> {
    debugger
    return this.http.post(jsonURL, data);
  }

  //after apply click on filter
  ApplyClick(form, fields) {

    this.filterdata = [];
    this.filterContent = []
    for (var i = 0; i < fields.length; i++) {
      var FilterObj = fields[i];
      if (FilterObj.DataType == "Textbox") {
        if (form.value[FilterObj.ValueExpr] != null && form.value[FilterObj.ValueExpr] != "" && form.value[FilterObj.ValueExpr] != undefined) {
          this.filterdata[FilterObj.ValueExpr] = [form.value[FilterObj.ValueExpr]]
          var txtfiltercontent = {}
          txtfiltercontent = {
            "ControlId": FilterObj.DisplayExpr,
            "Values": [form.value[FilterObj.ValueExpr]]
          }
          this.filterContent.push(txtfiltercontent);
        }


      }

      else if (FilterObj.DataType == "Dropdown") {
        if (FilterObj.selectedItems != undefined) {
          this.filterdata[FilterObj.ValueExpr] = FilterObj.selectedItems;
          var dropdownfiltercontent = {
            "ControlId": FilterObj.DisplayExpr,
            "Values": [FilterObj.selectedItems[0][FilterObj.DisplayExpr]]
          }
          this.filterContent.push(dropdownfiltercontent);
        }

      }

      else if (FilterObj.DataType == "AutocompleteGrid") {
        if (FilterObj.selectedItems != undefined) {
          var FilterselectedItems = "";
          this.filterdata[FilterObj.ValueExpr] = FilterObj.selectedItems;
          var autofiltercontent = {
            "ControlId": FilterObj.DisplayExpr,
            "Values": ["" + FilterselectedItems + ""]
          }
          this.filterContent.push(autofiltercontent);
        }

      }

      else if (FilterObj.DataType == "Date") {
        if (FilterObj.DefaultValues != [] && FilterObj.DefaultValues != undefined && FilterObj.DefaultValues != "") {


          var date1 = formatDate(FilterObj.DefaultValues, 'dd/MMM/yyyy', 'en');
          var date = new Date(formatDate(FilterObj.DefaultValues, 'yyyy-MM-dd', 'en')).toISOString();

          // var datestr = new Date(FilterObj.DefaultValues.year,FilterObj.DefaultValues.month-1,FilterObj.DefaultValues.day);
          // var date = formatDate(datestr, 'dd/MMM/yyyy ', 'en');


          this.filterdata[FilterObj.ValueExpr] = [date1]
          var datefiltercontent = {
            "ControlId": FilterObj.DisplayExpr,
            "Values": [date1]
          }
          this.filterContent.push(datefiltercontent);
        }

      }


      else if (FilterObj.DataType == "CheckBox") {
        if (form.value[FilterObj.ValueExpr] != null && form.value[FilterObj.ValueExpr] != "" && form.value[FilterObj.ValueExpr] != undefined) {
          if (form.value[FilterObj.ValueExpr] != undefined) {
            for (var z = 0; z < FilterObj.DataValues.length; z++) {
              if (FilterObj.DataValues[z].Actualvalue == form.value[FilterObj.ValueExpr].toString()) {
                this.filterdata[FilterObj.ValueExpr] = FilterObj.DataValues[z].Apivalue;
              }
            }
          }
          var chkfiltercontent = {}
          chkfiltercontent = {
            "ControlId": FilterObj.DisplayExpr,
            "Values": [form.value[FilterObj.ValueExpr]]
          }
          this.filterContent.push(chkfiltercontent);
        }

      }
    }
    this.FilterList.filterdata = this.filterdata;
    this.FilterList.filterContent = this.filterContent;
    return this.FilterList;

  }

  formatDate(date) {
    if (date !== undefined && date !== "") {
      var myDate = new Date(date);
      var month = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ][myDate.getMonth()];
      var str = myDate.getDate() + "/" + month + "/" + myDate.getFullYear();
      return str;
    }
    return "";
  }
}

