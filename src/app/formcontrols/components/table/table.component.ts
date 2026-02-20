import { Component, OnInit, Input, Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements OnInit {
@Input()MainTableColumnList:any=[];
@Input()MainTableData:any=[];
@Input()IndexShow:boolean=false;
@Input()IsEdit:boolean=false;
@Input()IsDelete:boolean=false;
@Output()EditRow:EventEmitter<any>=new EventEmitter;
@Output()DeleteRow:EventEmitter<any>=new EventEmitter;
  constructor() { }

  ngOnInit() {
    console.log(this.MainTableData);
  }

  EditMainRecord(data,index){

  }
  DeleteMainRecord(data,index){

  }
}
