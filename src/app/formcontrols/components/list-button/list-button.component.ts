import { Component, OnInit, Output, EventEmitter, Input } from "@angular/core";
@Component({
  selector: "list-button",
  templateUrl: './list-button.component.html',
  styles: []
})
export class ListButtonComponent implements OnInit {
  defaultVisible: boolean;
  @Input() FilterShow:boolean=false;
  @Input() AddNewDropdown:boolean=false;
  @Input() AddNew:boolean=true;
  @Input() ExportExcel:boolean=true;
  @Input() ExportPdf:boolean=true;
  @Input() coloumshow:boolean=true;
  @Input() excelDisable:boolean;
  @Input() pdfDisable:boolean;
  @Input() dropdownSource:any=[];
  @Output() open: EventEmitter<any> = new EventEmitter<any>();
  @Output() openFilter:EventEmitter<any>=new EventEmitter<any>();
  @Output() ExcelExport: EventEmitter<any> = new EventEmitter<any>();
  @Output() PdfExport: EventEmitter<any> = new EventEmitter<any>();
  @Output() openColumnWindow:EventEmitter<any>=new EventEmitter<any>();
  @Output() Close: EventEmitter<any> = new EventEmitter<any>();
  tooltiptxt:string="Apply Filter";
  constructor() {
    this.defaultVisible = false;
  }
  ngOnInit() {
  }
  toggleDefault() {
    this.defaultVisible = !this.defaultVisible;
 } 
  openWindow(){
    this.open.emit();
  }
  openFilterWindow(){
    this.openFilter.emit();
  }
  OnItemClick(Item){debugger
    this.open.emit(Item);
  }
  exportAsExcelFile(){
    this.ExcelExport.emit();
  }

  exportAsPDF(){
    this.PdfExport.emit();
  }

  openModal1(){debugger
    this.openColumnWindow.emit();
  }
  closeWindowList(){
    this.Close.emit();
  }
}
