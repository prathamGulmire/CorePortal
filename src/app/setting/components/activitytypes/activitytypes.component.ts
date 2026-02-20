import { Configuration } from './../../../app.constants';
// import { NgxSpinnerService } from 'ngx-spinner';
import { ExportdataService } from './../../../shared/services/exportdata.service';
import { Component, OnInit } from '@angular/core';
import { CountriesService } from '../../service/countries.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-activitytypes',
  templateUrl: './activitytypes.component.html',
  styleUrls: ['./activitytypes.component.css'],
  providers: []
})
export class ActivitytypesComponent implements OnInit {
  users: any = [];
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
  tableshow = false;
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
  showFilterRow: boolean;
  isPopupVisible: boolean = true;
  keyExpr: any;
  constructor(private countriesservice: CountriesService, private Configuration: Configuration,
    private router: Router, private ExportdataService: ExportdataService
    ,         /*   private SpinnerService: NgxSpinnerService */) {
      debugger;
    this.Configuration.RefershOnMenuClick();
    this.Configuration.ModalDragFunction();
    this.showFilterRow = true;
    this.cloneIconClick = this.cloneIconClick.bind(this);
  }

  ngOnInit() {
    debugger;
    this.Configuration.mySettings.columns = {};
    this.Configuration.GetData('assets/data/setting/Activity/activityType-list.json')
      .subscribe((data: []) => this.cols = data,
        err => {
          console.log(err);
          this.Configuration.isLoadIndicatorVisible = false;
          this.apiErr = this.Configuration.getErrorMessage(err);
          this.apiErrShow = true;
        },
        () => {
          /* #need to convert data to into json and then into array  */
          this.GetApiUrl = this.cols.GetApi;
          this.keyExpr = this.cols.keyExpr;
          this.summaryConfig = this.cols.summaryConfig;
          this.cols = this.cols.data;
          this.getListData();
          // this.SpinnerService.hide();
        });

  }

  getListData() {
    this.Configuration.GetDataWithApi(this.GetApiUrl)
      .subscribe((data: []) => this.users = data,
        err => {
        },
        () => {
          debugger;
          this.source = this.users;
          this.tableshow = true;
        });
  }

  /* #row double click function */
  rowSelect(data) {
    debugger;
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
  openWindow(data, myclass) {
    if (data == undefined || data == '' || data == null) {
      data = [];
    }
    data.myclass = myclass;
    this.Configuration.localstorage = data;
    this.router.navigate(['/setting/activitytypes-form']);
  }

  openModal() {
    debugger;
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

  onFocusedRowChanging(e) {
    const rowsCount = e.component.getVisibleRows().length,
      pageCount = e.component.pageCount(),
      pageIndex = e.component.pageIndex();

    if (e.event.key && e.prevRowIndex === e.newRowIndex) {
      if (e.newRowIndex === rowsCount - 1 && pageIndex < pageCount - 1) {
        e.component.pageIndex(pageIndex + 1).done(function () {
          e.component.option('focusedRowIndex', 0);
        });
      } else if (e.newRowIndex === 0 && pageIndex > 0) {
        e.component.pageIndex(pageIndex - 1).done(function () {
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
      setTimeout(function () { component.lastClickTime = 0; component.clickCount = 0; }, 350);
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
  /* #To export table data in excel format */
  public exportAsExcelFile() {
    debugger;
    // this.source1=this.source.getFilteredAndSorted();
    this.ExportdataService.exportAsExcelFile(this.source, 'ActivityType.xlsx', 'table1');
  }

  /* #To export table data in pdf format */
  exportAsPDF() {
    debugger;
    // this.source1=this.source.getFilteredAndSorted();
    this.ExportdataService.exportAsPDF('table1', 'ActivityType.pdf', this.source, this.columns);
  }
  cloneIconClick(e) {

  }
}
