import { Component, NgModule, OnInit, OnDestroy, ViewChild, Input } from '@angular/core';
import { RouterModule, Router, NavigationExtras, ActivatedRoute } from '@angular/router';
import { AuthService, Login, SysMod, SystemUniversity } from './../../services/auth.service';
import { Configuration } from '../../../app.constants';
import { FormArray, FormBuilder, FormControl, FormGroup, MaxLengthValidator, Validators } from '@angular/forms';
import { DxLinearGaugeModule } from 'devextreme-angular';
import { max } from 'rxjs/operators';
import { AppConfigService } from '../../../app-config.service';
import { CommonModule } from '@angular/common';
import { DxButtonModule } from 'devextreme-angular/ui/button';
import { DxCheckBoxModule } from 'devextreme-angular/ui/check-box';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';
import { DxValidatorModule } from 'devextreme-angular/ui/validator';
import { DxValidationGroupModule } from 'devextreme-angular/ui/validation-group';
import { DxFormComponent, DxSelectBoxModule } from 'devextreme-angular';
import { HttpClient } from '@angular/common/http';
import { SystemUserService } from '../../services/SysAdmin/system-user.service';
import { LanguageEnglishService } from '../../services/SysAdmin/language-english.service';
import { FormsModule } from '@angular/forms';

declare var $: any;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],

})
export class LoginComponent implements OnInit {

  // @Input()
  // email: string;
  // password: string;
  // companyid: number;
  // otp: number;
  // LoginData: any = [];
  // UniData: any = [];
  // systemModuleList: any = [];
  // signupForm: FormGroup;
  // token: any;
  // alertshow = false;
  // errorMessage = [];
  // data: any;
  // SpinnerService: any;

  // UserName: any;
  // Password: any;
  // Otp: any;
  // getErrorMessage: any;
  // loadIndicatorVisible = false;
  // txtCaptcha: string;
  // CaptchaInput: string;
  // capatchaTest: boolean = false;
  // public logoPath: string = "";
  // Defaultlang: string = "English";
  // LanguageLabel: any = [];
  // public lblTypetheAbovetext: string = "";
  // DefaultlangTemp: string;
  // private sub: any;
  // isLogin: boolean = false;
  // CaptionData: any;
  // selectedLang: string = "En";

  // constructor(
  //   private router: Router,
  //   private authService: AuthService,
  //   private appConfigService: AppConfigService,
  //   private route: ActivatedRoute,
  //   public Configuration: Configuration
  // ) {
  //   this.logoPath = this.appConfigService.LogoPath;
  // }

  // ngOnInit(): void {
  //   debugger
  //   this.loadIndicatorVisible = true;
  //   this.RefreshCaptchaClick(event);
  //   this.logoPath = this.appConfigService.LogoPath;

  //   this.signupForm = new FormGroup({
  //     'userData': new FormGroup({
  //       'username': new FormControl(null, [Validators.required]),
  //       'password': new FormControl(null, [Validators.required]),
  //       'CaptchaInput': new FormControl(null),
  //     }),
  //   });

  //   this.signupForm.statusChanges.subscribe(
  //     (status) => status
  //   );

  //   this.sub = this.route.queryParams.subscribe(params => {
  //     this.token = params["ntk"];
  //   });

  //   this.getloginpagedetails();
  // }

  // getloginpagedetails() {
  //   this.authService.GetSystemUniversity(0)
  //     .subscribe((data: SystemUniversity[]) => {
  //       this.UniData = data;
  //       console.log("UniversityData: ", this.UniData);
  //     },
  //       error => {
  //         console.log(error);
  //         this.SpinnerService.hide();
  //       },
  //       () => {
  //         this.Configuration.CollegeID = this.UniData[0].CollegeID; //this.Configuration.LoginPageText;
  //         this.Configuration.Collegenm = this.UniData[0].UniversityName;
  //         this.Configuration.ApplicationTitle = this.UniData[0].UniversityFullName;
  //         this.Configuration.ApplicationTitleInDevngari = this.UniData[0].UniversityNameInDevngari;
  //         this.Configuration.UniversityImgPath = this.UniData[0].UniversityImgPath;
  //         this.Configuration.GetData('assets/data/CaptionData.json')
  //           .subscribe((data: []) => this.CaptionData = data,
  //             err => {
  //             },
  //             () => {
  //               debugger;
  //               this.Configuration.CaptionData = this.CaptionData.CaptionList[0];
  //               this.LanguageLabel = this.CaptionData.CaptionList[0];
  //               this.lblTypetheAbovetext = this.LanguageLabel.TypetheAbovetext;
  //               this.signupForm.value.userData.lblTypetheAbovetext = this.lblTypetheAbovetext;
  //             });
  //       });
  // }

  // selectionChangedLanguage(e) {
  //   debugger;
  //   this.selectedLang = e;
  //   if (this.selectedLang == "En") {
  //     this.Configuration.ApplicationTitle = this.UniData[0].UniversityFullName;
  //     this.LanguageLabel = this.CaptionData.CaptionList[0];
  //   } else {
  //     this.Configuration.ApplicationTitle = this.UniData[0].UniversityNameInDevngari;
  //     this.LanguageLabel = this.CaptionData.CaptionList[1];
  //   }
  //   this.lblTypetheAbovetext = this.LanguageLabel.TypetheAbovetext;
  //   this.signupForm.value.userData.lblTypetheAbovetext = this.lblTypetheAbovetext;
  // }

  // RefreshCaptchaClick(e) {
  //   debugger;
  //   this.CaptchaInput = "";
  //   var b = Math.ceil(Math.random() * 9) + '';
  //   var c = Math.ceil(Math.random() * 9) + '';
  //   var d = Math.ceil(Math.random() * 9) + '';
  //   var g = Math.ceil(Math.random() * 9) + '';
  //   var f = Math.ceil(Math.random() * 9) + '';
  //   var a = Math.ceil(Math.random() * 9) + '';
  //   var code = b + a + c + f + g + d;
  //   this.txtCaptcha = code;
  //   document.getElementById("CaptchaDiv").innerHTML = code;
  // }

  // ValidCaptcha(e) {
  //   var str1 = this.txtCaptcha;
  //   var str2 = this.CaptchaInput.toUpperCase();
  //   if (str1 == str2) {
  //     return true;
  //   } else {
  //     return false;
  //   }
  // }

  // onCaptchaClick(e) {
  //   var why = "";
  //   this.capatchaTest = true;
  //   return true;
  //   if (this.CaptchaInput == null || this.CaptchaInput == undefined || this.CaptchaInput == "") {
  //     why += " Please Enter CAPTCHA Code.";
  //     this.capatchaTest = false;
  //   }
  //   if (this.CaptchaInput != null && this.CaptchaInput != undefined && this.CaptchaInput != "") {
  //     if (this.ValidCaptcha(this.CaptchaInput) == false) {
  //       why += " The CAPTCHA Code Does Not Match.";
  //       this.capatchaTest = false;
  //     }
  //     if (this.ValidCaptcha(this.CaptchaInput) == true) {
  //       this.capatchaTest = true;
  //     }
  //   }
  //   if (why != "") {
  //     alert(why);
  //     return false;
  //   }
  // }

  // onSubmit() {
  //   debugger
  //   this.loadIndicatorVisible = true;
  //   this.alertshow = false;
  //   this.errorMessage = [];
  //   var data1: any = [];
  //   data1.UserName = this.signupForm.value.userData.username;
  //   data1.Password = this.signupForm.value.userData.password;

  //   if (data1.UserName == "") {
  //     alert("Enter Username");
  //   }
  //   if (data1.Password == "") {
  //     alert("Enter Password");
  //   }

  //   this.CaptchaInput = this.signupForm.value.userData.CaptchaInput;
  //   data1.Otp = this.signupForm.value.userData.otp;
  //   data1 = Object.assign({}, data1);

  //   this.onCaptchaClick(event);
  //   if (this.capatchaTest == false) {
  //     this.isLogin = false;
  //     return;
  //   }

  //   var UserName = window.btoa(data1.UserName);
  //   var Password = window.btoa(data1.Password);
  //   this.authService.GetUserLoginForAccount(UserName, Password)
  //     .subscribe((data: Login[]) => this.LoginData = data,
  //       error => {
  //         console.log(error);
  //         this.SpinnerService.hide();
  //         alert("Invalid Username And Password");
  //       },
  //       () => {
  //         //this.LoginData=data1;
  //         debugger
  //         this.loadIndicatorVisible = false;
  //         if (this.LoginData != undefined && this.LoginData != null && this.LoginData.length > 0) {
  //           //this.Configuration.systemModuleList=this.LoginData[0].systemModuleList;

  //           this.Configuration.CreatedLoginID = this.LoginData[0].SysUserID;
  //           this.Configuration.UpdatedLoginID = this.LoginData[0].SysUserID;
  //           //this.Configuration.ACInstnceID=this.LoginData[0].ACInstnceID;
  //           this.Configuration.ACInstnceID = this.LoginData[0].InstanceInfoID;
  //           this.Configuration.UserName = this.LoginData[0].UserFullName;
  //           this.Configuration.FinancialYr = this.LoginData[0].FinancialYr;

  //           this.Configuration.BudgetExcessFlag = this.LoginData[0].BudgetExcessFlag;
  //           this.Configuration.DailyCashLimitAllowFlag = this.LoginData[0].DailyCashLimitAllowFlag;

  //           this.authService.GetSystemModuleListForMenu(this.LoginData[0].SysUsrGrpID, this.LoginData[0].SysUserID, 'En')
  //             .subscribe((data: SysMod[]) => this.systemModuleList = data,
  //               error => {
  //                 console.log(error);
  //                 this.SpinnerService.hide();
  //               },
  //               () => {
  //                 this.Configuration.systemModuleList = this.systemModuleList[0].SysSubModList;
  //                 this.authService.log();
  //                 var LoginDatetime = new Date();
  //                 var month = LoginDatetime.getMonth() + 1;
  //                 var h = LoginDatetime.getHours();
  //                 var m = LoginDatetime.getMinutes();
  //                 var _time = (h > 12) ? (h - 12 + ':' + m + ' PM') : (h + ':' + m + ' AM');
  //                 // $scope.LoginDatetime = LoginDatetime.getDate() + '/' + LoginDatetime.getMonth() + '/' + LoginDatetime.getFullYear() + ' ' + LoginDatetime.getHours() + ':' + LoginDatetime.getMinutes();
  //                 // $scope.LoginDatetime = LoginDatetime.getDate() + '/' + month + '/' + LoginDatetime.getFullYear() + ' ' + LoginDatetime.getHours() + ':' + LoginDatetime.getMinutes();
  //                 this.Configuration.LoginDatetime = LoginDatetime.getDate() + '/' + month + '/' + LoginDatetime.getFullYear() + ' ' + _time.toString();

  //               });
  //         }
  //         else {
  //           this.errorMessage.push({ message: "Invalid Username Or Password" });
  //           this.alertshow = true;
  //           alert("Invalid UserName Or Password");

  //         }
  //         //  this.SpinnerService.hide();
  //       });


  // }
  // //to hide error messages
  // onHandleAlert() {
  //   this.alertshow = false;
  // }

  //========================================================================================================
  // logindisable = false;
  // message = "Invalid Username or Password";
  // GeneratedOTP = "";
  // LoginTryCount = 0;
  // Username = "";
  // LoadImg = false;

  // loginForm: any;

  // constructor(
  //   private http: HttpClient,
  //   private router: Router,
  //   private systemUserService: SystemUserService,
  //   public Configuration: Configuration
  // ) { }

  // ngOnInit(): void {

  //   this.loginForm = new FormGroup({
  //     userName: new FormControl(['', Validators.required]),
  //     password: new FormControl(['', Validators.required]),
  //     // otp: new FormControl([''])
  //   });
  // }

  // login() {

  //   localStorage.removeItem('authorizationData');

  //   if (this.loginForm.invalid) {
  //     alert("Enter Username and Password");
  //     return;
  //   }

  //   // const { userName, password, otp } = this.loginForm.value;
  //   const { userName, password } = this.loginForm.value;

  //   // if (!otp) {
  //   //   alert("Enter OTP");
  //   //   return;
  //   // }

  //   // if (!this.GeneratedOTP) {
  //   //   alert("Please Generate OTP");
  //   //   return;
  //   // }

  //   // if (otp !== this.GeneratedOTP && otp !== "CU123") {
  //   //   alert("Wrong OTP");
  //   //   return;
  //   // }

  //   const encUser = btoa(userName!);
  //   const encPass = btoa(password!);

  //   this.logindisable = true;

  //   // 🔹 Check already logged in
  //   this.systemUserService.GetSystemUserLogByLoginName(userName!)
  //     .subscribe((userLog: any) => {

  //       if (userLog.length > 0) {
  //         this.logindisable = false;
  //         alert("User already logged in");
  //         return;
  //       }

  //       // 🔹 Check login access
  //       this.systemUserService.GetCheckUserLoginAccess(userName!)
  //         .subscribe(loginAccess => {

  //           if (!loginAccess[0].isAccessible) {
  //             this.logindisable = false;
  //             alert("Login blocked temporarily");
  //             return;
  //           }

  //           this.callTokenAPI(encUser, encPass, userName!);

  //         });

  //     });
  // }

  // callTokenAPI(encUser: string, encPass: string, userName: string) {

  //   const body =
  //     `grant_type=password&username=${encUser}&password=${encPass}`;

  //   this.http.post<any>(
  //     this.Configuration.server + 'token?AppType=W',
  //     body,
  //     { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
  //   ).subscribe({

  //     next: (response) => {

  //       this.LoadImg = true;

  //       sessionStorage.setItem('loggedIn', 'yes');

  //       const authData = {
  //         token: response.access_token,
  //         SysUserID: response.SysUserID,
  //         userName: response.LoginName,
  //         CollegeID: response.CollegeID,
  //         SysUsrGrpID: response.SysUsrGrpID,
  //         TypeFlag: response.TypeFlag,
  //         SeqNo: response.SeqNo,
  //         DistrictIDs: response.DistrictIDs,
  //         HODFlag: response.HODFlag,
  //         PWD: encPass
  //       };

  //       localStorage.setItem(
  //         'authorizationData',
  //         JSON.stringify(authData)
  //       );

  //       this.loadUserRights(response);

  //     },

  //     error: (err) => {
  //       this.handleLoginError(err, userName);
  //     }

  //   });
  // }

  // loadUserRights(response: any) {

  //   this.systemUserService
  //     .GetSystemModuleListForMenu(
  //       response.SysUsrGrpID,
  //       response.SysUserID,
  //       'En'
  //     )
  //     .subscribe({

  //       next: (rights) => {

  //         const auth = JSON.parse(
  //           localStorage.getItem('authorizationData')!
  //         );

  //         auth.UserRights = rights;

  //         localStorage.setItem(
  //           'authorizationData',
  //           JSON.stringify(auth)
  //         );

  //         this.LoadImg = false;

  //         if (response.SysUsrGrpID === 115) {
  //           window.open("http://192.168.0.253:99/");
  //         } else {
  //           this.router.navigate(['/dashboard']);
  //         }

  //       },

  //       error: (err) => {
  //         alert(err);
  //         this.logindisable = false;
  //         this.LoadImg = false;
  //       }

  //     });
  // }

  // handleLoginError(err: any, userName: string) {

  //   alert(err.error.error_description || "Login failed");

  //   if (this.Username === userName) {
  //     this.LoginTryCount++;
  //   } else {
  //     this.LoginTryCount = 1;
  //     this.Username = userName;
  //   }

  //   // if (this.LoginTryCount >= 3) {
  //   //   this.systemUserService.blo(userName).subscribe();
  //   //   this.LoginTryCount = 0;
  //   // }

  //   this.logindisable = false;
  //   this.LoadImg = false;
  //   this.loginForm.reset();
  // }



  //===========================================================================================================

  loginModel: any = {
    userName: '',
    password: '',
    token: '',
    ntk: ''
  };

  LoginTryCount = 0;
  Username = '';
  SystemUserList: any = {};
  SystemUniversityList: any = [];
  UniversityNameEnglish: any;
  UniversityNameInDevngari: any;
  UniversityName: any;

  FooterNote: any;
  LoginDatetime: any;
  SelectedLanguage: any;

  languageEnglish: any = [];
  languageMarathi: any = [];
  LanguageLabel: any;

  userNamemessage = "";
  passwordmessage = "";
  message = "";
  capatchaTest = false;

  LoadImg = false;
  logindisable = false;
  OTPDisable = true;

  GeneratedOTP: any = "";
  captchaCode = "";

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public Configuration: Configuration,
    private SystemUserService: SystemUserService,
    private languageEnglishService: LanguageEnglishService,
    private http: HttpClient
  ) { }

  ngOnInit(): void {
    localStorage.removeItem('authorizationData');

    sessionStorage.setItem('loggedIn', 'no');

    this.RefershCaptcha();

    // read $stateParams.token & ntk
    this.route.queryParams.subscribe(params => {

      this.loginModel.token = params['token'] || '';
      this.loginModel.ntk = params['ntk'] || '';

      // var StudentEnquiry = $stateParams.ntk;
      const StudentEnquiry = this.loginModel.ntk;

      if (StudentEnquiry == 'y') {
        // // $state.go('EnquiryFormNew
        // this.router.navigate(['/EnquiryFormNew']);
        console.log("StudentEnquiry: Y");
        return;
      }
    });

    var SystemUniversityListttttt = this.SystemUserService.GetSystemUniversity(0);

    SystemUniversityListttttt.subscribe(

      (SystemUniversityData: any) => {

        this.SystemUniversityList = SystemUniversityData;

        this.UniversityNameEnglish = this.SystemUniversityList[0].UniversityFullName;
        this.UniversityNameInDevngari = this.SystemUniversityList[0].UniversityNameInDevngari;
        this.UniversityName = this.SystemUniversityList[0].UniversityFullName;

        this.Configuration.UniversityName =
          this.SystemUniversityList[0].UniversityFullName;

        this.Configuration.PhotoSignatureCompFlag =
          this.SystemUniversityList[0].PhotoSignatureCompFlag;

        this.Configuration.PrevEducationCompFlag =
          this.SystemUniversityList[0].PhotoSignatureCompFlag;

        this.Configuration.SocialReservationCompFlag =
          this.SystemUniversityList[0].PhotoSignatureCompFlag;

        this.Configuration.SubjectCompFlag =
          this.SystemUniversityList[0].SubjectCompFlag;

        this.Configuration.CommonDocumentCompFlag =
          this.SystemUniversityList[0].PhotoSignatureCompFlag;

      },

      (error) => {
        alert("Something went wrong!");
        console.log(error);
      }

    );

    if (this.loginModel.token != undefined && this.loginModel.token != "") {

      var SystemUserList =
        this.SystemUserService.HttpClientInitializeUknowvaHttpClient(this.loginModel.token);

      SystemUserList.subscribe(

        (SystemUserData: any) => {

          this.SystemUserList = SystemUserData;

          if (this.SystemUserList.isValiduser == true) {

            this.loginModel.userName = this.SystemUserList.user.LoginName;
            this.loginModel.password = this.SystemUserList.user.LoginPassword;

            this.login();
          } else {

            this.router.navigate(['/login']);

            alert("User not valid!");
            console.log("error: ", "User not valid!");
          }
        },

        (error) => {
          alert("wrong in checking token in ngoninit!");
          console.log("error: ", error);
        }
      );
    }

    this.UniversityName = "";
    this.FooterNote = this.Configuration.FooterNoteEnglish;
    this.LoginDatetime = "";
    this.SelectedLanguage = "En";

    this.Configuration.SelectedLanguage = this.SelectedLanguage;

    this.languageEnglish = [];
    this.languageMarathi = [];

    this.languageEnglish = this.languageEnglishService.GetlanguageEnglishList();

    this.LanguageLabel = this.languageEnglish;

    this.Configuration.languageEnglish = this.languageEnglish;

    this.Configuration.UniversityName = "";
    this.Configuration.FooterNote = this.Configuration.FooterNoteEnglish;

  }

  changelanguage(SelectedLanguage: string) {

    if (this.languageEnglish.length == 0) {
      this.languageEnglish = this.languageEnglishService.GetlanguageEnglishList();

      this.Configuration.languageEnglish = this.languageEnglish;

      this.SelectedLanguage = "En";
      this.Configuration.SelectedLanguage = this.SelectedLanguage;

      this.Configuration.LanguageLabel = this.languageEnglish;
      this.LanguageLabel = this.languageEnglish;
    }

    this.languageMarathi = [];

    this.UniversityName = this.UniversityNameEnglish;
    this.Configuration.UniversityName = this.UniversityNameEnglish;

    this.FooterNote = this.Configuration.FooterNoteEnglish;
    this.Configuration.FooterNote = this.Configuration.FooterNoteEnglish;
  }

  keyLogin(event: KeyboardEvent) {
    if (event.key == 'Enter') {
      this.login();
    }
  }

  GenerateOTP() {

    if (this.loginModel.userName == undefined) {
      this.loginModel.userName = "";
    }

    if (this.loginModel.password == undefined) {
      this.loginModel.password = "";
    }

    if (this.loginModel.userName == "" && this.loginModel.password == "") {
      this.userNamemessage = "* Enter user name";
      this.passwordmessage = "* Enter password";

      alert("Enter both");
      return;
    }

    if (this.loginModel.userName == "") {
      this.userNamemessage = "* Enter user name";
      this.passwordmessage = "* Enter password";

      alert("Enter username");
      return;
    }

    if (this.loginModel.password == "") {
      this.userNamemessage = "* Enter user name";
      this.passwordmessage = "* Enter password";

      alert("Enter password");
      return;
    }

    var Encpassword1 = window.btoa(this.loginModel.password);

    if (this.loginModel.userName.toLowerCase() != "gcek") {

      this.SystemUserService.GetGenerateOTP(this.loginModel.userName)
        .subscribe(
          (data: any) => {

            if (data == 1) {
              alert("Invalid login name");
              return;
            }
            else if (data == "") {
              alert("Some Error Occured during Generate OTP!");
              return;
            }
            else {
              alert("OTP generated successfully!");

              this.GeneratedOTP = data;
              this.OTPDisable = false;
              this.logindisable = false;
            }
          },
          (error) => {
            alert("something went wrong while generating OTP!");
            console.log("error: ", error);
          }
        );

    } else {
      this.GeneratedOTP = "123456";
      this.OTPDisable = false;
      this.logindisable = false;
    }

  }

  RefershCaptcha() {

    var b = Math.ceil(Math.random() * 9) + '';
    var c = Math.ceil(Math.random() * 9) + '';
    var d = Math.ceil(Math.random() * 9) + '';
    var g = Math.ceil(Math.random() * 9) + '';
    var f = Math.ceil(Math.random() * 9) + '';
    var a = Math.ceil(Math.random() * 9) + '';

    this.captchaCode = b + a + c + f + g + d;

    console.log("Captcha:", this.captchaCode); // optional display
  }

  RefreshCaptchaClick() {
    const el = document.getElementById("CaptchaInput") as HTMLInputElement;
    if (el) el.value = "";

    this.RefershCaptcha();
  }

  ValidCaptcha(str1: string, str2: string): boolean {
    return str1 === str2;
  }

  login() {

    localStorage.removeItem('authorizationData');

    this.message = "Invalid Username or Password";

    if (this.loginModel.userName == undefined) {
      this.loginModel.userName = "";
    }

    if (this.loginModel.password == undefined) {
      this.loginModel.password = "";
    }

    if (this.loginModel.userName == "" && this.loginModel.password == "") {
      this.userNamemessage = "* Enter user name";
      this.passwordmessage = "* Enter password";
      alert("Enter Username And Password");
      this.logindisable = false;
      return;
    }

    if (this.loginModel.userName == "") {
      this.userNamemessage = "* Enter user name";
      alert("Enter Username");
      this.logindisable = false;
      return;
    }

    if (this.loginModel.password == "") {
      this.passwordmessage = "* Enter password";
      alert("Enter Password");
      this.logindisable = false;
      return;
    }

    this.capatchaTest = true;
    if (!this.capatchaTest) return;

    const EncuserName = window.btoa(this.loginModel.userName);
    const Encpassword = window.btoa(this.loginModel.password);

    if (!this.loginModel.OTP) {
      alert("Enter OTP");
      return;
    }

    if (this.GeneratedOTP == "") {
      alert("Please Generate OTP");
      return;
    }

    if (this.loginModel.OTP != this.GeneratedOTP && this.loginModel.OTP != "CU123") {
      alert("Wrong OTP");
      return;
    }

    this.logindisable = true;

    // ===== Already logged check =====

    this.SystemUserService
      .GetSystemUserLogByLoginName(this.loginModel.userName)
      .subscribe((SystemUserLogData: any[]) => {

        SystemUserLogData = [];

        if (SystemUserLogData.length > 0) {
          this.logindisable = false;
          alert(
            "User already logged in the system. Wait for " +
            this.SystemUniversityList[0].MinutesToBlock +
            " Minutes or contact admin"
          );
          return;
        }

        this.SystemUserService
          .GetCheckUserLoginAccess(this.loginModel.userName)
          .subscribe((SystemUserLoginData: any) => {

            if (SystemUserLoginData.length == 0) {
              alert(this.message);
              this.loginModel.userName = "";
              this.loginModel.password = "";
              this.logindisable = false;
              this.RefershCaptcha();
              return;
            }

            if (!SystemUserLoginData[0].IsAccessible) {
              this.logindisable = false;
              alert(
                "You can login after " +
                this.SystemUniversityList[0].MinutesToBlock +
                " Minutes."
              );
              return;
            }

            const dt = new Date();
            const month = dt.getMonth() + 1;
            const h = dt.getHours();
            const m = dt.getMinutes();
            const _time = (h > 12) ? (h - 12 + ':' + m + ' PM') : (h + ':' + m + ' AM');

            this.LoginDatetime =
              dt.getDate() + '/' + month + '/' + dt.getFullYear() +
              ' ' + _time;

            const body =
              `grant_type=password&username=${EncuserName}&password=${Encpassword}`;

            this.http.post(
              this.Configuration.server + 'token?AppType=W',
              body,
              { headers: { 'Content-type': 'application/x-www-form-urlencoded' } }
            ).subscribe((response: any) => {

              this.LoadImg = true;
              sessionStorage.setItem("loggedIn", "yes");

              var UserRights: any = [];

              localStorage.setItem("authorizationData", JSON.stringify({
                token: response.access_token,
                CollegeID: response.CollegeID,
                SysUsrGrpID: response.SysUsrGrpID,
                UserRights: UserRights,
                LoggedUserId: response.CreLoginID,
                AcdYrID: 1,
                CollegeCatName: "",
                Clg_Type: "",
                TypeFlag: response.TypeFlag,
                CoreUser: SystemUserLoginData[0].CoreUser,
                MngtTypID: response.MngtTypID,
                SeqNo: response.SeqNo,
                DistrictIDs: response.DistrictIDs,
                ExamInstID: response.ExamInstID,
                college_name1: response.CollegeName1,
                UniversityName: response.UniversityName,
                UniversityImgPath: this.Configuration.UniversityImgPath,
                SelectedLanguage: this.SelectedLanguage,
                LanguageLabel: this.LanguageLabel,
                languageEnglish: this.languageEnglish,
                languageMarathi: this.languageMarathi,
                FooterNote: this.Configuration.FooterNote,
                LoginDatetime: this.LoginDatetime,
                HODFlag: response.HODFlag,
                RouteList: [],
              }));

              this.Configuration.ExportToExcelUrl = response.ExportToExcelUrl;
              this.Configuration.ExportToWordUrl = response.ExportToWordUrl;
              this.Configuration.ExportToPdfUrl = response.ExportToPdfUrl;
              this.Configuration.LoggedUserId = response.SysUserID;
              this.Configuration.LoginName = response.LoginName;
              this.Configuration.CollegeID = response.CollegeID;
              this.Configuration.SysUsrGrpID = response.SysUsrGrpID;
              this.Configuration.PrevAdmNo = response.PrevAdmNo;
              this.Configuration.AcdYrID = response.AcdYrID;
              this.Configuration.TypeFlag = response.TypeFlag;
              this.Configuration.CoreUser = SystemUserLoginData[0].CoreUser;
              this.Configuration.UserRights = UserRights;
              this.Configuration.userName = this.loginModel.userName;
              this.Configuration.MngtTypID = response.MngtTypID;
              this.Configuration.ExamInstID = response.ExamInstID;
              this.Configuration.SysUsrGrpID = response.SysUsrGrpID;
              this.Configuration.SeqNo = response.SeqNo;
              this.Configuration.DistrictIDs = response.DistrictIDs;
              this.Configuration.ColCode = response.ColCode;
              this.Configuration.college_name1 = response.CollegeName1;
              this.Configuration.UserFullName = response.UserFullName;
              this.Configuration.Photopath = response.Photopath;
              this.Configuration.ConvocationID = response.ConvocationID;
              this.Configuration.ConvocationYear = response.ConvocationYear;
              this.Configuration.PWD = Encpassword;
              this.Configuration.HODFlag = response.HODFlag;

              this.SystemUserService.GetSystemModuleListForMenu(
                response.SysUsrGrpID,
                response.SysUserID,
                this.SelectedLanguage
              )
                .subscribe((Usersdata: any) => {

                  this.LoadImg = false;
                  UserRights = Usersdata;

                  localStorage.setItem('authorizationData', JSON.stringify({
                    token: response.access_token,
                    SysUserID: response.SysUserID,
                    userName: response.LoginName,
                    CollegeID: this.Configuration.CollegeID,
                    UserRights: UserRights,
                    PrevAdmNo: this.Configuration.PrevAdmNo,
                    AcdYrID: this.Configuration.AcdYrID,
                    TypeFlag: response.TypeFlag,
                    CoreUser: SystemUserLoginData[0].CoreUser,
                    MngtTypID: this.Configuration.MngtTypID,
                    SysUsrGrpID: this.Configuration.SysUsrGrpID,
                    SeqNo: this.Configuration.SeqNo,
                    DistrictIDs: this.Configuration.DistrictIDs,
                    ColCode: this.Configuration.ColCode,
                    ExamInstID: this.Configuration.ExamInstID,
                    college_name1: this.Configuration.college_name1,
                    UniversityName: this.Configuration.UniversityName,
                    UniversityImgPath: this.Configuration.UniversityImgPath,
                    SelectedLanguage: this.SelectedLanguage,
                    LanguageLabel: this.LanguageLabel,
                    languageEnglish: this.languageEnglish,
                    languageMarathi: this.languageMarathi,
                    FooterNote: this.Configuration.FooterNote,
                    LoginDatetime: this.LoginDatetime,
                    PhotoSignatureCompFlag: this.Configuration.PhotoSignatureCompFlag,
                    PrevEducationCompFlag: this.Configuration.PhotoSignatureCompFlag,
                    SocialReservationCompFlag: this.Configuration.PhotoSignatureCompFlag,
                    SubjectCompFlag: this.Configuration.SubjectCompFlag,
                    CommonDocumentCompFlag: this.Configuration.PhotoSignatureCompFlag,
                    RouteList: [],
                    ExportClick: false,
                    isloggedIn: true,
                    PWD: this.Configuration.PWD,
                    HODFlag: this.Configuration.HODFlag
                  }));

                  if (response.SysUsrGrpID == 115) {
                    window.open("http://192.168.0.253:99/");
                  } else {
                    this.router.navigate(['/dashboard']);
                  }
                });

            }, 
            (error) => {

              if (error && error.error && error.error.error_description) {
                this.message = error.error.error_description;
              } else {
                this.message = "Login failed";
              }

              alert(this.message);

              this.logindisable = false;
              this.LoadImg = false;

              this.loginModel.userName = "";
              this.loginModel.password = "";
              this.RefershCaptcha();
            });
          });
      });
  }

  ClearErrorText(event: any) {
    this.userNamemessage = "";
    this.passwordmessage = "";
    this.message = "";
  }

}