import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { DataAccessService } from '../../shared/services/dataaccess.service';
import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';
import {
  Observable
} from 'rxjs';

export class Login {
  SysUserID: number;
  UserName: string;
  Password: string;
  CompanyID: number;
  ACInstnceID: number;
  UserFullName: string;
  FinancialYr: string;
}
export class SystemUniversity {
  UniversityID: number;
  UniversityCode: string;
  UniversityName: string;
  UniversityAddress1: string;
  UniversityNameInDevngari: string;
  UniversityFullName: string;
  UniversityImgPath: string;
}
export class AccountLogIn {
  StuPoartlaID: number;
  StudeMailId: string;
  FirstName: string;
  LastName: string;
  StuGender: string;
  MobileNo: string;
  Password: string;
  StudentID: number;
  PhotoPath: string;
  SignPath: string;
  prospectshow: number;
  ExternalFlag: string;
}
export class SysMod {
  SysModID: number;
  SysModName: string;
  ModuleRouteName: string;
  ModuleImageClass: string;
  SysSubModList: SysSubModList;
}
export class SysSubModList {
  SysSubModID: number;
  SysModID: number;
  SequenceNo: number;
  SysSubModName: string;
  SubModuleImageClass: string;
  SysSubModShrtName: string;
  UserManualDoc: string;
  SysProgList: SysProgList;
}
export class SysProgList {
  SysProgID: number;
  SysProgName: number;
  GridFormToOpen: number;
  Path: string;
  PrgImgClass: string;
  isaddable: string;
  isupdatable: string;
  isdeletable: string;
  isprintable: string;
  isReadOnly: string;
  Instruction: string;
  InStructionInDevnagri: string;
}
@Injectable()
export class AuthService {
  loggedIn = false;
  User: any;

  redirectUrl: string;
  constructor(private dataService: DataAccessService,
    private http: HttpClient, private router: Router) { }

  get isLoggedIn() {
    return this.loggedIn;
  }

  public log() {
    debugger

    this.loggedIn = true;
    // localStorage.setItem('currentUser',userName);
  }

  public GetSystemUniversity(UniversityID) {
    debugger
    this.dataService.setControllerName = '/SystemUniversity/'; //System -> SystemUniversity
    this.dataService.setMethodName = 'GetSystemUniversityList?UniversityID=' + UniversityID + ''
    return this.dataService.getAll<SystemUniversity[]>();
  }

  public GetUsersLogin(CompanyID, UserName, Password) {
    debugger
    this.dataService.setControllerName = '/Users/';
    this.dataService.setMethodName = 'GetUsersLogin?CompanyID=' + CompanyID + '&UserName=' + UserName + '&Password=' + Password; // setting method name from API controller.
    return this.dataService.getAll<Login[]>();
  }

  public GetUserLoginForAccount(UserName, Password) {
    debugger
    this.dataService.setControllerName = '/System/';
    this.dataService.setMethodName = 'GetUserLoginForAccount?UserName=' + UserName + '&Password=' + Password;
    return this.dataService.getAll<Login[]>();
  }

  public GetSystemModuleListForMenu(SysUserGrpID, SysUserID, SelectedLanguage) {
    debugger
    this.dataService.setControllerName = '/SystemUser/'; // System -> SystemUser
    this.dataService.setMethodName = 'GetSystemModuleListForMenu?SysUserGrpID=' + SysUserGrpID + '&SysUserID=' + SysUserID + '&SelectedLanguage=' + SelectedLanguage + '';
    return this.dataService.getAll<SysMod[]>();
  }

  AddFileDetails(data: FormData): Observable<string> {
    let headers = new HttpHeaders();
    headers.append('Content-Type', 'form-data');
    headers.append('Accept', 'application/json');
    headers.append('Authorization', 'Bearer ' + sessionStorage.getItem('auth_token'));

    const httpOptions = {
      headers: headers
    };
    return this.http.post<any>('https://gcektestapi.core-campus.in/api/System/AddFileDetails/', data, httpOptions);
  }
}