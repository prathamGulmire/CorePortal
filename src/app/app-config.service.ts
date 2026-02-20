import { Injectable, Inject } from '@angular/core';
import {HttpClient} from '@angular/common/http';
/* import { APP_BASE_HREF } from '@angular/common'; 
 */
@Injectable({
  providedIn: 'root'
})
export class AppConfigService {

  private appConfig: any;

  constructor(private http: HttpClient) { }

  loadAppConfig() {
    /* return this.http.get('http://zylemdemo.com/proclaim/assets/data/config.json')
    ,@Inject(APP_BASE_HREF) private baseHref:string
    /* this.baseHref+  */
    return this.http.get('./../assets/data/config.json')
      .toPromise()
      .then(data => {
        this.appConfig = data;
      });
  }

  get apiUrl() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.apiUrl;
  }
  get server() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.server;
  }
  get serverWithApiUrl() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.serverWithApiUrl;
  }
  get ApplicationTitle(){
    if(!this.appConfig){
      throw Error('Config file not loaded!');
    }
    return this.appConfig.ApplicationTitle;
  }
  get ApplicationTitleInDevngari(){
    if(!this.appConfig){
      throw Error('Config file not loaded!');
    }
    return this.appConfig.ApplicationTitleInDevngari;
  }
  get UniversityImgPath(){
    if(!this.appConfig){
      throw Error('Config file not loaded!');
    }
    return this.appConfig.UniversityImgPath;
  }
  get LogoPath() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.LogoPath;
  }

  get AppLogoPath() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.AppLogoPath;
  }

  get ClientTitle(){
    if(!this.appConfig){
      throw Error('Config file not loaded!');
    }
    return this.appConfig.ClientTitle;
  }
  get email(){
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.email;
  }
  get mySettings(){
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.mySettings;
  }
  get months(){
    if(!this.appConfig){
      throw Error('Config file not loaded');
    }
    return this.appConfig.months
  }
  get SchemeData(){
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.SchemeData;
  }
  get CompanyID(){
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.CompanyID;
  }
  get Logo1() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.Logo1;
  }
  get Logo2() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.Logo2;
  }
  get FinancialYr() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.FinancialYr;
  }
  get ACInstnceID() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.ACInstnceID;
  }
  get CollegeID() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.CollegeID;
  }
  get Collegenm() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.Collegenm;
  }
  get CaptionData() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.CaptionData;
  }
  get LoginDatetime() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.LoginDatetime;
  }
  get DailyCashLimitAllowFlag() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.DailyCashLimitAllowFlag;
  }
  get BudgetExcessFlag() {
    if (!this.appConfig) {
      throw Error('Config file not loaded!');
    }
    return this.appConfig.BudgetExcessFlag;
  }
}
