import { Component, OnInit ,Input} from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-api-errorhandle',
  template: `
  <div class="modal" id="myModal" [style.display]="showModal ? 'block' : 'none'">
  <div class="modal-dialog">
      <div class="modal-content animated bounceInRight">
          <div *ngIf="errmsg.errorShow" class="modal-header" style="background-color:#ed5565; color:white">
              <h3 class="modal-title"><i class="fa fa-warning"></i> Error</h3>
          </div>
          <div *ngIf="!errmsg.errorShow" class="modal-header" style="background-color:#1ab394; color:white">
          <h3 class="modal-title"><i class="fa fa-warning"></i> Message</h3>
          </div>                
          <div class="modal-body text-center">
             <h4>{{errmsg.message}} </h4> 
             <button *ngIf="errmsg.errorShow" type="button" class="btn btn-danger btn-rounded" (click) = "OkClick()">Ok</button> 
             <button *ngIf="!errmsg.errorShow" type="button" class="btn btn-primary btn-rounded" (click) = "OkClick()">Ok</button> 
          </div>
      </div>
   </div>
</div>
  `,
  styles: []
})
export class ApiErrorhandleComponent implements OnInit {
  @Input()errmsg:any;
  showModal:boolean=true;
  color:string='#ed5565';
  constructor() {}
 
  ngOnInit() {
    if(this.errmsg.code==500){
      this.color='#ed5565';
    }
    else{
      this.color='green';
    }
  }

  getErrorMessage(err: HttpErrorResponse): string[] {
    var errorMessages: any = [];
    if (err.error) {
      if(err.error.error.message!=undefined){
        errorMessages=err.error.error.message;
      }
      else{
        errorMessages="Error Occured !!!";
      }

    }
    if(errorMessages.length==0){
      errorMessages="Error Occured !!!";
    }
    this.showModal=true;
    this.errmsg=errorMessages;
    return errorMessages;
  }

  OkClick(){
    this.showModal=false;
  }
}
