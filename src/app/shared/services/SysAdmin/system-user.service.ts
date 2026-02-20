import { Injectable } from '@angular/core';
import { DataAccessService } from '../dataaccess.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class SystemUserService {

  constructor(private dataService: DataAccessService,
    private http: HttpClient, private router: Router
  ) { }

  private setApi(controller: string, method: string) {
    this.dataService.setControllerName = controller;
    this.dataService.setMethodName = method;
  }

  public GetSystemUserLogByLoginName(LoginName) {
    const params = {
      LoginName: LoginName
    };
    this.dataService.setControllerName = '/SystemUser/'; //System -> SystemUniversity
    this.dataService.setMethodName = 'GetSystemUserLogByLoginName';
    return this.dataService.getAllWithPara(params);
  }

  AddSystemUser(object: any) {
    this.setApi('/SystemUser/', 'PostInsertSystemUser');
    return this.dataService.add(object);
  }

  UpdateSystemUser(object: any) {
    this.setApi('/SystemUser/', 'PostSystemUser');
    return this.dataService.update(object);
  }

  DeleteSystemUser(SysUserID: any) {
    this.setApi('/SystemUser/', 'DeleteSystemUser');
    return this.dataService.delete({ SysUserID });
  }

  GetDeleteSystemUser(UpdLoginID: any, SysUserID: any) {
    this.setApi('/SystemUser/', 'GetDeleteSystemUser');
    return this.dataService.getAllWithPara({ UpdLoginID, SysUserID });
  }

  GetBasicDepartmentList(DepartmentID: any) {
    this.setApi('/NonTeachingStaffProfile/', 'GetBasicDepartmentList');
    return this.dataService.getAllWithPara({ DepartmentID });
  }

  GetBasicDepartmentByEmployeeType(StaffID: any) {
    this.setApi('/BasicDepartment/', 'GetBasicDepartmentByEmployeeType');
    return this.dataService.getAllWithPara({ StaffID });
  }

  GetCheckDuplicateStaffByCollege(StaffID: any, CollegeID: any, SysUserID: any) {
    this.setApi('/SystemUser/', 'GetCheckDuplicateStaffByCollege');
    return this.dataService.getAllWithPara({ StaffID, CollegeID, SysUserID });
  }

  GetCheckDuplicateStaffByCollegeAndDepartment(StaffID: any, CollegeID: any, DepartmentID: any) {
    this.setApi('/SystemUser/', 'GetCheckDuplicateStaffByCollegeAndDepartment');
    return this.dataService.getAllWithPara({ StaffID, CollegeID, DepartmentID });
  }

  GetCheckDuplicateStaffByCollegeForUpdate(StaffID: any, CollegeID: any, SysUserID: any) {
    this.setApi('/SystemUser/', 'GetCheckDuplicateStaffByCollegeForUpdate');
    return this.dataService.getAllWithPara({ StaffID, CollegeID, SysUserID });
  }

  GetCheckDuplicateStaffByCollegeAndDepartmentForUpdate(StaffID: any, CollegeID: any, DepartmentID: any, SysUserID: any) {
    this.setApi('/SystemUser/', 'GetCheckDuplicateStaffByCollegeAndDepartmentForUpdate');
    return this.dataService.getAllWithPara({ StaffID, CollegeID, DepartmentID, SysUserID });
  }

  GetUserTypeFlagList() {
    this.setApi('/SystemUser/', 'GetUserTypeFlagList');
    return this.dataService.getAll();
  }

  GetEmployeeTypeList() {
    this.setApi('/SystemUser/', 'GetEmployeeTypeList');
    return this.dataService.getAll();
  }

  GetSystemUserExpiryDays() {
    this.setApi('/SystemUser/', 'GetSystemUserExpiryDays');
    return this.dataService.getAll();
  }

  GetExpiryDate(UniversityID: any) {
    this.setApi('/SystemUniversity/', 'GetExpiryDate');
    return this.dataService.getAllWithPara({ UniversityID });
  }

  GetSystemUsereList(LoginID: any) {
    this.setApi('/SystemUser/', 'GetSystemUserList');
    return this.dataService.getAllWithPara({ LoginID });
  }

  GetSystemUserListForAuditTrailReport(TypeFlag: any) {
    this.setApi('/SystemUser/', 'GetSystemUserListForAuditTrailReport');
    return this.dataService.getAllWithPara({ TypeFlag });
  }

  GetSystemUserById(SysUserID: any) {
    this.setApi('/SystemUser/', 'GetSystemUserById');
    return this.dataService.getAllWithPara({ SysUserID });
  }

  GetSystemUser(LoginID: any) {
    this.setApi('/SystemUser/', 'GetSystemUser');
    return this.dataService.getAllWithPara({ LoginID });
  }

  GetUserRightsById(SysModID: any, SysUsrGrpID: any) {
    this.setApi('/SystemUser/', 'GetUsersRightsById');
    return this.dataService.getAllWithPara({
      SysModID,
      SysUsrGrpID: parseInt(SysUsrGrpID)
    });
  }

  GetSystemModuleListForMenu(SysUserGrpID: any, SysUserID: any, SelectedLanguage: any) {
    this.setApi('/SystemUser/', 'GetSystemModuleListForMenu');
    return this.dataService.getAllWithPara({
      SysUserGrpID: parseInt(SysUserGrpID),
      SysUserID,
      SelectedLanguage
    });
  }

  GetCheckDependancy(SysUserID: any) {
    this.setApi('/SystemUser/', 'GetCheckDependancy');
    return this.dataService.getAllWithPara({ SysUserID });
  }

  GetCheckPreDetails(TypeFlag: any, LoginName: any, EmailId: any, CellNo: any) {
    this.setApi('/SystemUser/', 'GetCheckPreDetails');
    return this.dataService.getAllWithPara({ TypeFlag, LoginName, EmailId, CellNo });
  }

  GetUserProfileDetailsById(SysUserID: any) {
    this.setApi('/SystemUser/', 'GetUserProfileDetailsById');
    return this.dataService.getAllWithPara({ SysUserID });
  }

  GetUpdateSystemUserLog(xFrmString: any, xFrmProgramID: any, xFrmOpenedByUserID: any) {
    this.setApi('/SystemUser/', 'GetUpdateSystemUserLog');
    return this.dataService.getAllWithPara({
      xFrmString,
      xFrmProgramID,
      xFrmOpenedByUserID
    });
  }

  ValidateLogin(LoginName: any, Encpassword1: any) {
    this.setApi('/SystemUser/', 'ValidateLogin');
    return this.dataService.getAllWithPara({ LoginName, Encpassword1 });
  }

  GetGenerateOTP(LoginName: any) {
    this.setApi('/SystemUser/', 'GetGenerateOTP');
    return this.dataService.getAllWithPara({ LoginName });
  }

  GetExecuteSQLScript(scripttxt: any) {
    this.setApi('/SystemUser/', 'GetExecuteSQLScript');
    return this.dataService.getAllWithPara({ scripttxt });
  }

  HttpClientInitializeUknowvaHttpClient(token: any) {
    this.setApi('/SystemUser/', 'HttpClientInitializeUknowvaHttpClient');
    return this.dataService.getAllWithPara({ token });
  }

  PostSystemUserAfterLogin(object: any) {
    this.setApi('/SystemUser/', 'PostSystemUserAfterLogin');
    return this.dataService.add(object);
  }

  GetCheckUserLoginAccess(UserName: any) {
    this.setApi('/SystemUser/', 'GetCheckUserLoginAccess');
    return this.dataService.getAllWithPara({ UserName });
  }

  PostDeleteSystemUserLog(object: any) {
    this.setApi('/SystemUser/', 'PostDeleteSystemUserLog');
    return this.dataService.add(object);
  }

  PostDeleteSystemUserLogList(object: any) {
    this.setApi('/SystemUser/', 'PostDeleteSystemUserLogList');
    return this.dataService.add(object);
  }

  // GetSystemUserLogByLoginName(LoginName: any) {
  //   this.setApi('/SystemUser/', 'GetSystemUserLogByLoginName');
  //   return this.dataService.getAllWithPara({ LoginName });
  // }

  GetSystemUserLogList(SysUserID: any) {
    this.setApi('/SystemUser/', 'GetSystemUserLogList');
    return this.dataService.getAllWithPara({ SysUserID });
  }

  GetSystemUniversity(UniversityID: any) {
    this.setApi('/SystemUniversity/', 'GetSystemUniversityList');
    return this.dataService.getAllWithPara({ UniversityID });
  }

  GetUserForRequestApproval(SysUsrGrpID: any) {
    this.setApi('/SystemUser/', 'GetUserForRequestApproval');
    return this.dataService.getAllWithPara({ SysUsrGrpID });
  }

  GetUserGroupForRequestApproval() {
    this.setApi('/SystemUser/', 'GetUserGroupForRequestApproval');
    return this.dataService.getAll();
  }

  PostDeleteSystemUserPhoto(object: any) {
    this.setApi('/SystemUser/', 'DeleteSystemUserPhoto');
    return this.dataService.add(object);
  }

  GetSystemByLanguageList(AcdYrID: any) {
    this.setApi('/SystemByLanguage/', 'GetSystemByLanguageList');
    return this.dataService.getAllWithPara({ ByLanguageID: 0 });
  }

  GetSystemUserGroupForList(ActiveFlag: any) {
    this.setApi('/SystemUserGroup/', 'GetSystemUserGroupForList');
    return this.dataService.getAllWithPara({ ActiveFlag });
  }

  GetSystemUserByUserGrpIDForAT(SysUsrGrpID: any) {
    this.setApi('/SystemUser/', 'GetSystemUserByUserGrpIDForAT');
    return this.dataService.getAllWithPara({ SysUsrGrpID });
  }

  GetUserLogAuditTrailReport(ReportType: any, SysUserID: any, FromDate: any, ToDate: any) {
    this.setApi('/SystemLogData/', 'GetUserLogAuditTrailReport');
    return this.dataService.getAllWithPara({
      ReportType, SysUserID, FromDate, ToDate
    });
  }

  GetUserActivityAuditTrailReport(SysUserID: any, FromDate: any, ToDate: any) {
    this.setApi('/SystemLogData/', 'GetUserActivityAuditTrailReport');
    return this.dataService.getAllWithPara({
      SysUserID, FromDate, ToDate
    });
  }

  GetBasicStaffByTypeFlag(TypeFlag: any) {
    this.setApi('/SystemUser/', 'GetBasicStaffByTypeFlag');
    return this.dataService.getAllWithPara({ TypeFlag });
  }

  GetBasicStaffList() {
    this.setApi('/SystemUser/', 'GetBasicStaffList');
    return this.dataService.getAll();
  }

  GetlanguageEnglishList() {
    return {
      Name: "Name",
      FacultySequenceNo: "Faculty Sequence No",
      FacultyNameByLanguage: "Faculty Name By Language"
    };
  }

  GetlanguageMarathiList() {
    return {
      Name: "नाव",
      FacultySequenceNo: "विद्याशाखा क्रमांक",
      FacultyNameByLanguage: "भाषेनुसार विद्याशाखाचे नाव"
    };
  }

  CheckMobileNoDuplication(CellNo: any) {
    this.setApi('/SystemUser/', 'CheckMobileNoDuplication');
    return this.dataService.getAllWithPara({ CellNo });
  }

  CheckEmailIDDuplication(EmailId: any) {
    this.setApi('/SystemUser/', 'CheckEmailIDDuplication');
    return this.dataService.getAllWithPara({ EmailId });
  }

  GetCollegewiseUserConfigurationlist(CollegeID: any) {
    this.setApi('/SystemUser/', 'GetCollegewiseUserConfigurationlist');
    return this.dataService.getAllWithPara({ CollegeID });
  }
}
