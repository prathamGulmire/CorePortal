import { Injectable } from '@angular/core';
import { DataAccessService } from './dataaccess.service';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private dataService: DataAccessService) { }

  private setApi(controller: string, method: string) {
    this.dataService.setControllerName = controller;
    this.dataService.setMethodName = method;
  }

  GetAddToToolBarMenu(ModuleIds: any) {
    this.setApi('/Menu/', 'GetAddToToolBarMenu');
    return this.dataService.getAllWithPara({ ModuleIds });
  }

  GetAddToToolBarMenuForSideBar(ModuleIds: any, UserId: any) {
    this.setApi('/Menu/', 'GetAddToToolBarMenuForSideBar');
    return this.dataService.getAllWithPara({ ModuleIds, UserId });
  }

  GetAdmissionLoginDetail(CollegeId: any, LoggedUserId: any, AcdYrID: any) {
    this.setApi('/BasicCollege/', 'GetAdmissionLoginDetail');
    return this.dataService.getAllWithPara({ CollegeId, LoggedUserId, AcdYrID });
  }

  GetInsertAcdYrClg(CollegeID: any, AcdYrID: any, CreLoginID: any) {
    this.setApi('/AcademicYearCollege/', 'GetInsertAcdYrClg');
    return this.dataService.getAllWithPara({ CollegeID, AcdYrID, CreLoginID });
  }

  GetInsertLoginInfo(LoggedUserId: any, userName: any) {
    this.setApi('/SystemUser/', 'GetInsertLoginInfo');
    return this.dataService.getAllWithPara({ LoggedUserId, userName });
  }

  GetUpdateLogoutInfo(LoggedUserId: any, userName: any) {
    this.setApi('/SystemUser/', 'GetUpdateLogoutInfo');
    return this.dataService.getAllWithPara({ LoggedUserId, userName });
  }

  GetInstanceDetails(AcademicInstanceID: any, ExamInstanceID: any) {
    this.setApi('/SystemUser/', 'GetInstanceDetails');
    return this.dataService.getAllWithPara({ AcademicInstanceID, ExamInstanceID });
  }

  GetDistrictListByStateID(StateID: any) {
    this.setApi('/BasicDistricts/', 'GetDistrictListByStateID');
    return this.dataService.getAllWithPara({ StateID });
  }

  GetCollegeListByDistrictAndMandal(AcdYrID: any, DistrictID: any) {
    this.setApi('/GovtColEnroll/', 'GetCollegeListByDistrict');
    return this.dataService.getAllWithPara({ AcdYrID, DistrictID });
  }

  GetDistrictListByLoggedID(StateID: any, LoggedUserId: any) {
    this.setApi('/GovtColEnroll/', 'GetDistrictListByLoggedID');
    return this.dataService.getAllWithPara({ StateID, LoggedUserId });
  }

  GetCollegeListByDistrictAndMandalGovtPvt(AcdYrID: any, DistrictID: any, GovtOrPvt: any) {
    this.setApi('/GovtColEnroll/', 'GetCollegeListByDistrictAndMandalGovtPvt');
    return this.dataService.getAllWithPara({ AcdYrID, DistrictID, GovtOrPvt });
  }

  GetCollegeNameForExamModule(CollegeID: any) {
    this.setApi('/ExamForms/', 'GetCollegeNameForExamModule');
    return this.dataService.getAllWithPara({ CollegeID });
  }

  GetCurretnExamInst(AcdYrID: any) {
    this.setApi('/ExamForms/', 'GetCurretnExamInst');
    return this.dataService.getAllWithPara({ AcdYrID });
  }

  GetLoginInfo(AcdYrID: any) {
    this.setApi('/ExamInstance/', 'GetCurrentExamInstance');
    return this.dataService.getAll();
  }

  PostDeleteSystemUserLog(object: any) {
    this.setApi('/SystemUser/', 'PostDeleteSystemUserLog');
    return this.dataService.add(object);
  }

  GetColumnsList() {
    this.setApi('/SystemUser/', 'GetColumnsList');
    return this.dataService.getAll();
  }

  GetPostDeleteSystemUserLogFromSessionEnd(SysUserID: any) {
    this.setApi('/SystemUser/', 'GetPostDeleteSystemUserLogFromSessionEnd');
    return this.dataService.getAllWithPara({ SysUserID });
  }

  GetConvocationInstanceDetails(ConvocationID: any) {
    this.setApi('/SystemUser/', 'GetConvocationInstanceDetails');
    return this.dataService.getAllWithPara({ ConvocationID });
  }

  GetSystemProgramInstructionListByProgID(SysProgID: any) {
    this.setApi('/SystemProgramInstruction/', 'GetSystemProgramInstructionListByProgID');
    return this.dataService.getAllWithPara({ SysProgID });
  }

}
