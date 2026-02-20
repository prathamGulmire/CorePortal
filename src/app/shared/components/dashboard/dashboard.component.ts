import { Component, HostListener, OnInit } from '@angular/core';
import { NavItem } from './../../nav-item';
import { DynamicScriptLoaderService } from './../../services/dynamic-script-loader-service.service';
import { Configuration } from '../../../app.constants';
import { AppConfigService } from '../../../app-config.service';
import { MenuService } from '../../services/menu.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],

})
export class DashboardComponent implements OnInit {

  public logoPath: string = "";
  userName: string;
  UserPhoto: string;
  UniversityName: any;
  CollegeID: any;
  college_name1: any;
  FooterNote: any;
  LoginDatetime: any;
  LanguageLabel: any[];
  UniversityImgPath: any;
  InstanceList: any = [];
  ExamInstanceRemark = "";
  InstanceName = "";
  CollegeVisible = false;
  BoardVisible = false;
  SystemUserLog: any = {};
  GovtCollegeVisible: boolean;
  UsersRightsdata: any = [];
  adminuser: any = false;
  modulesList: any = [];
  ok: string;
  isOpen: boolean = false;

  constructor(
    private dynamicScriptLoader: DynamicScriptLoaderService,
    public Configuration: Configuration,
    public appConfigService: AppConfigService,
    public MenuService: MenuService,
    private router: Router
  ) { }

  ngOnInit() {
    // this.logoPath = this.appConfigService.LogoPath;
    if(sessionStorage.getItem('loggedIn') != 'yes') {
      console.log("loggedIn: ", 'no');
      this.router.navigate(['login']);
    }

    var authData = JSON.parse(localStorage.getItem('authorizationData') || '{}');

    this.userName = this.Configuration.UserFullName;
    this.UserPhoto = this.Configuration.Photopath;

    this.Configuration.userName = authData.userName;

    this.Configuration.UniversityName = authData.UniversityName;
    this.UniversityName = authData.UniversityName;
    this.UniversityImgPath = authData.UniversityImgPath;

    this.Configuration.LoggedUserId = authData.SysUserID;
    this.Configuration.CollegeID = authData.CollegeID;
    this.CollegeID = authData.CollegeID;

    this.Configuration.AcdYrID = authData.AcdYrID;
    this.Configuration.PrevAdmNo = authData.PrevAdmNo;

    this.Configuration.TypeFlag = authData.TypeFlag;
    this.Configuration.MngtTypID = authData.MngtTypID;
    this.Configuration.SysUsrGrpID = authData.SysUsrGrpID;

    this.Configuration.college_name1 = authData.college_name1;
    this.college_name1 = authData.college_name1;

    this.Configuration.SeqNo = authData.SeqNo;

    this.Configuration.UserRights = authData.UserRights;
    this.Configuration.DistrictIDs = authData.DistrictIDs;

    this.Configuration.SelectedLanguage = authData.SelectedLanguage;
    this.Configuration.languageEnglish = authData.languageEnglish;
    this.Configuration.languageMarathi = authData.languageMarathi;

    this.FooterNote = authData.FooterNote;
    this.Configuration.ExamInstID = authData.ExamInstID;
    this.LoginDatetime = authData.LoginDatetime;

    if (authData) {
      authData.RouteList = [];
      localStorage.setItem('authorizationData', JSON.stringify(authData));
    }

    this.Configuration.LanguageLabel = authData.LanguageLabel;
    this.LanguageLabel = this.Configuration.LanguageLabel;

    var InstanceList = this.MenuService.GetInstanceDetails(
      this.Configuration.AcdYrID,
      this.Configuration.ExamInstID
    );

    InstanceList.subscribe(
      (InstanceListdata: any) => {

        this.InstanceList = InstanceListdata;
        console.log("AcdYrID: ", this.Configuration.AcdYrID);
        console.log("InstanceList: ", InstanceListdata);

        if (InstanceListdata && InstanceListdata.length > 0) {
          this.ExamInstanceRemark = InstanceListdata[0].ExamInstanceRemark;
          this.InstanceName = InstanceListdata[0].InstanceName;
        }
      },
      (InstanceList: any) => {
        alert(InstanceList);
      }
    );

    if (this.Configuration.TypeFlag.trim() != 'U') {
      this.BoardVisible = false;
      this.CollegeVisible = true;
    }
    else {
      this.BoardVisible = true;
      this.CollegeVisible = false;
    }

    if (this.Configuration.TypeFlag == "C") {
      this.GovtCollegeVisible = false;
    }

    this.UsersRightsdata = this.Configuration.UserRights;
    this.modulesList = this.UsersRightsdata;

    var authData = JSON.parse(localStorage.getItem('authorizationData') || '{}');
    authData.RouteList = [];
    localStorage.setItem('authorizationData', JSON.stringify(authData));
  }

  MyProfile() {
    this.router.navigate(['SystemUserView']);
  }

  logOut() {

    if(!confirm("You really want to logout?")) {
      return;
    }

    sessionStorage.setItem('loggedIn', 'no');

    localStorage.removeItem('authorizationData');

    this.SystemUserLog = {};
    this.SystemUserLog.SysUserID = this.Configuration.LoggedUserId;

    this.MenuService.PostDeleteSystemUserLog(this.SystemUserLog)
      .subscribe({
        next: () => { },
        error: (error: any) => {
          alert(error);
        }
      });

    this.router.navigate(['/login']);
  }

  ChangePassword() {
    this.router.navigate(['ForgetPassword']);
  }

  OpenModule(ModuleRouteName: string, SysModID: number) {

    if (ModuleRouteName === "StudentRequestBoard") {

      this.router.navigate(
        ['StudentRequestBoard', 'StudentRequestDashBoard'],
        { queryParams: { SysModID: SysModID } }
      );

    } else {

      const Object = [{ SysModID: SysModID }];

      const authData = JSON.parse(localStorage.getItem('authorizationData') || '{}');
      authData.RouteList = Object[0];
      localStorage.setItem('authorizationData', JSON.stringify(authData));

      this.router.navigate([ModuleRouteName], {
        queryParams: { SysModID: SysModID }
      });
    }
  }

  @HostListener('window:beforeunload', ['$event'])
  onBeforeUnload(event: any) {

    event.preventDefault();
    event.returnValue = "If you refresh or close browser, your session will expire and all data will be lost";

    // For login history deleted
    sessionStorage.setItem('loggedIn', 'no');
    localStorage.removeItem('authorizationData');

    this.MenuService
      .GetPostDeleteSystemUserLogFromSessionEnd(this.Configuration.LoggedUserId)
      .subscribe(
        data => {
          this.ok = "";
        },
        error => {
          alert(error);
        }
      );
  }

  @HostListener('window:unload', ['$event'])
  onUnload(event: Event) {
    localStorage.clear(); // or removeItem if you only want one key
    sessionStorage.setItem('loggedIn', 'no');
  }
}
