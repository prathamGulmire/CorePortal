import { PrivilegeService } from './../../services/privilege.service';
import { Configuration } from './../../../app.constants';
import { ExportdataService } from './../../../shared/services/exportdata.service';
import { Component, OnInit } from '@angular/core';
//import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-privilege',
  templateUrl: './privilege.component.html',
  styleUrls: ['./privilege.component.css'],
  providers:[]
})
export class PrivilegeComponent implements OnInit {
  privilege: any = [];
  showColoumnWindow = false;
  settings;
/* # basic settings for the table  */
  columns: any = [];
  source: any = [];
  lastClickTime = 0;
  source1: any = [];
  cols: any;
  excelDisable = false;
  pdfDisable = false;
  FilterList: any;
  filterdata: any = [];
  filterContent: any[];
  tooltiptxt = 'Apply Filter';
  tableshow = true;
  errorapi = false;
  apiErr: any;
  apiErrShow = false;
  GetApiUrl: any;
 page: any;
 selected: any;
 property: any;
 name: any;
 width: any;
 summaryFunc: any;
 customers: any = [];
 summaryConfig: any = [];
  PrivilegeForm: any;
  fields: any;
  keyExpr:any;
  ApiList: any;

 constructor(private privilegeService: PrivilegeService, private Configuration: Configuration,
             private router: Router, private ExportdataService: ExportdataService
   ,          /*   private SpinnerService: NgxSpinnerService */) {debugger;
             this.Configuration.RefershOnMenuClick();
             this.Configuration.ModalDragFunction();
  }

 ngOnInit() {debugger;
    this.Configuration.mySettings.columns = {};
    this.Configuration.GetData('assets/data/systemadministration/Privilege/privilege-list.json')
    .subscribe((data: []) => this.cols = data,
     err => {
       console.log(err);
      // this.SpinnerService.hide();
       this.apiErr = this.Configuration.getErrorMessage(err);
       this.apiErrShow = true;
     },
     () => {
               /* #need to convert data to into json and then into array  */
            /*  this.GetApiUrl = this.cols.GetApi;
             this.summaryConfig = this.cols.summaryConfig;
             this.cols = this.cols.data; */
             /* for (let i = 0; i < this.cols.length; i++) {
               switch (this.cols[i].summaryFunc) {
                 case 'average':
                 this.cols[i] = { prop: this.cols[i].prop, name: this.cols[i].name, summaryFunc: cells => this.Configuration.Average(cells) };
                 break;
                 case 'summaryForGender':
                 this.cols[i] = { prop: this.cols[i].prop, name: this.cols[i].name, summaryFunc: cells => this.Configuration.summaryForGender(cells) };
                 break;
                 case 'sum':
                 this.cols[i] = { prop: this.cols[i].prop, name: this.cols[i].name, summaryFunc: cells => this.Configuration.Sum(cells) };
                 break;
               }
               this.columns[this.cols[i].prop] = { title: this.cols[i].name ,
                 filter: true, sort: this.cols[i].sort, width: this.cols[i].width};
             } */

            this.GetApiUrl = this.cols.GetApi;
            this.keyExpr=this.cols.keyExpr;
            this.summaryConfig = this.cols.summaryConfig;
            this.cols = this.cols.data;
            this.getListData();
             
             //this.SpinnerService.hide();
     });

 }

 getListData() {   
   this.Configuration.GetData(this.GetApiUrl[0])
   .subscribe((data: []) => this.privilege = data,
   err => {
   },
   () => {debugger;
          this.source = this.privilege.data;
          this.tableshow = true;
   });
 }

 /* #row double click function */
 rowSelect(data) {debugger;
                  if (this.lastClickTime === 0) {
       this.lastClickTime = new Date().getTime();
     } else {
       const change = (new Date().getTime()) - this.lastClickTime;
       if (change < 400) {
           this.openWindow(data.selected[0], 'myeditclass');
       }
       this.lastClickTime = 0;
   }
 }

 /* #function to open Detail page */
 openWindow(data, myclass) {debugger
   if (data == undefined || data == '' || data == null) {
     data = [];
   }
   data.myclass = myclass;
   this.Configuration.localstorage = data;
  this.router.navigate(['/systemadministration/privilege-form']);
 }

 openModal() {debugger;
              this.showColoumnWindow = true;
 }
 hideModal() {
   this.showColoumnWindow = false;
 }
 Add(temp) {
   this.cols.push(temp.data);
   this.summaryConfig.totalItems.push(temp.Summary);
   this.showColoumnWindow = false;
 }
// Addpage(e){debugger

//   this.router.navigate(['/systemadministration/']);
//   e.event.preventDefault();
// }
 onFocusedRowChanging(e) {
   const rowsCount = e.component.getVisibleRows().length,
     pageCount = e.component.pageCount(),
     pageIndex = e.component.pageIndex();

   if (e.event.key && e.prevRowIndex === e.newRowIndex) {
     if (e.newRowIndex === rowsCount - 1 && pageIndex < pageCount - 1) {
       e.component.pageIndex(pageIndex + 1).done(function() {
         e.component.option('focusedRowIndex', 0);
       });
     } else if (e.newRowIndex === 0 && pageIndex > 0) {
       e.component.pageIndex(pageIndex - 1).done(function() {
         e.component.option('focusedRowIndex', rowsCount - 1);
       });
     }
   }
 }
 selectionChangedHandler(e) {
   const component = e.component;
   if (!component.clickCount) {
     component.clickCount = 1;
   } else {
     component.clickCount = component.clickCount + 1;
   }
   if (component.clickCount == 1) {
     component.lastClickTime = new Date();
     setTimeout(function() { component.lastClickTime = 0; component.clickCount = 0; }, 350);
   } else if (component.clickCount == 2) {
     const date: Date = new Date();
     if ((Number(date) - component.lastClickTime) < 300) {
       console.log('double click');
       this.openWindow(e.data, '');
     }
     component.clickCount = 0;
     component.lastClickTime = 0;
   }
 }
 onSubmit(e){debugger
  this.Configuration.onSubmit(this.privilege,this.fields);
  this.Configuration.PostDataWithApi(this.ApiList[0].SaveApi,this.privilege.value)
  .subscribe(value => {
    var msg:any=value;
  },
  err=>{
    console.log(err);
  })
}
  // convenience getter for easy access to form fields
  get f() { 
    return this.privilege.controls; 
  }

  //close the Form
  close(){
    this.router.navigate(['/systemadministration/usergroup']);
  }
}

