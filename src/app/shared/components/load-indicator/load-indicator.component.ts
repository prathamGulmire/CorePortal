import { Component, OnInit, Output,EventEmitter, Input } from "@angular/core";
import { Configuration} from './../../../app.constants';
@Component({
  selector: "app-load-indicator",
  template: `
  <dx-load-indicator id="large-indicator" 
  height="60" width="60"
  message="loading"
  [(visible)]="isLoadIndicatorVisible"></dx-load-indicator>
`,
  styles: [
   ' ::ng-deep #small-indicator, #medium-indicator, #large-indicator { vertical-align: middle;margin-right: 10px;}'
  ]
})

export class LoadIndicatorComponent implements OnInit {
  @Input()isLoadIndicatorVisible: any;
  Data:any;
  IsEmit:boolean;
  ValueExpr:any;
  IsRequired:boolean=false;
  @Output() event: EventEmitter<any> = new EventEmitter<any>();
  IsLocation=true;
/*   <span class="help-block" *ngIf="!ValueExpr.valid && ValueExpr.touched">{{validation.message}}</span>
 */
  constructor(public Configuration:Configuration) {}
  text: string;
 // event: any;
  ngOnInit() {debugger
 console.log("reached");
  }
 /*  onHiding(){
      this.Configuration.isLoadIndicatorVisible=false;
  } */

}
