import { HttpClient, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse, HttpResponse, HttpParams } from '@angular/common/http';

import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Configuration } from '../../app.constants';
import { Token } from '@angular/compiler';



class Name {
  private _mName: string;
  private _cName: string;

  getMethodName(): string {
    return this._mName;
  }

  setMethodName(value: string) {
    this._mName = value
  }

  get getControllerName(): string {
    return this._cName;
  }

  set setControllerName(value: string) {
    this._cName = value
  }
}


//http://192.168.0.253:82/api/BasicState/GetBasicStateList?StateID=0
@Injectable({
  providedIn: 'root'
})
export class DataAccessService {
  private actionUrl: string;

  private _mName: string;
  private _cName: string;

  get getMethodName(): string {
    return this._mName;
  }

  public set setMethodName(value: string) {
    this._mName = value
  }

  get getControllerName(): string {
    return this._cName;
  }

  public set setControllerName(value: string) {
    this._cName = value
  }

  constructor(
    private http: HttpClient, 
    private configuration: Configuration
  ) {
    this.actionUrl = configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
  }

  public getAll<T>(): Observable<T> {
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    return this.http.get<T>(this.actionUrl);
  }

  public getAllWithPara<T>(param): Observable<T> {
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    let httpParams = new HttpParams();
    Object.keys(param).forEach(key => {
      if (param[key] !== null && param[key] !== undefined) {
        httpParams = httpParams.set(key, param[key]);
      }
    });
    return this.http.get<T>(this.actionUrl, { params: httpParams });
  }

  public getAllWithToken<T>(): Observable<T> {
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    return this.http.get<T>(this.actionUrl, {
      headers: this.configuration.apiHeader
    });
  }

  public getAllWithDataAndToken<T>(itemToAdd: any): Observable<T> {
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    return this.http.get<T>(this.actionUrl + itemToAdd, {
      headers: this.configuration.apiHeader
    });
  }

  public getAllWithCondition<T>(id: string): Observable<T> {
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    return this.http.get<T>(this.actionUrl + id);
  }

  public getSingle<T>(id: string): Observable<T> {
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    return this.http.get<T>(this.actionUrl + id);
  }

  public addWithToken<T>(itemToAdd: any): Observable<T> {
    //const toAdd = { ItemName: itemName };
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    return this.http.post<T>(this.actionUrl, itemToAdd, {
      headers: this.configuration.apiHeader
    });
  }

  public add<T>(itemToAdd: any): Observable<T> {
    //const toAdd = { ItemName: itemName };
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    return this.http.post<T>(this.actionUrl, itemToAdd)

  }

  public update<T>(itemToUpdate: any): Observable<T> {
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    return this.http
      .post<T>(this.actionUrl, itemToUpdate);
  }

  public delete<T>(itemToUpdate: any): Observable<T> {
    this.actionUrl = this.configuration.serverWithApiUrl + this.getControllerName + this.getMethodName;
    return this.http.post<T>(this.actionUrl, itemToUpdate);
  }
}


@Injectable({
  providedIn: 'root'
})
export class CustomInterceptor implements HttpInterceptor {
  constructor() {
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // start our loader here
    //this._loadingBar.start();

    if (!req.headers.has('Content-Type')) {
      req = req.clone({ headers: req.headers.set('Content-Type', 'application/json') });

    }

    req = req.clone({ headers: req.headers.set('Accept', 'application/json') });

    return next.handle(req).pipe(

      catchError((error: HttpErrorResponse) => {
        let errMsg = '';
        // Client Side Error
        if (error.error instanceof ErrorEvent) {
          errMsg = `Error: ${error.error.message}`;
        }
        else {  // Server Side Error
          errMsg = `Error Code: ${error.status},  Message: ${error.message}`;
        }

        return throwError(error);
      })
    );
  }
}
