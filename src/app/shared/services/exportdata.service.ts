import { Injectable } from '@angular/core';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
const EXCEL_EXTENSION = '.xlsx';
import * as jsPDF from 'jspdf'
import 'jspdf-autotable';
import { Configuration } from './../../app.constants';

@Injectable({
  providedIn: 'root'
})
export class ExportdataService {

  constructor(private Configuration: Configuration) { }

  public exportAsExcelFile(json: any[], excelFileName: string, id: string): void {
    debugger
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
    const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
    const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    this.saveAsExcelFile(excelBuffer, excelFileName);
  }

  private saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
    FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + EXCEL_EXTENSION);
  }


  exportAsPDF(id, filename, data, headers) {
    debugger

    // var doc = new jsPDF('p','pt');
    var doc: any
    var header = function (data) {
      doc.setFontSize(18);
      doc.setTextColor(40);
      doc.setFontStyle('normal');
      //doc.addImage(headerImgData, 'JPEG', data.settings.margin.left, 20, 50, 50);
      doc.text("", data.settings.margin.left, 50);
    };
    var options = {
      beforePageContent: header,
      margin: {
        top: 80
      },
      startY: doc.autoTableEndPosY() + 20
    };

    doc.autoTable({
      beforePageContent: header,
      margin: {
        top: 30
      },
      startY: doc.autoTableEndPosY() + 20,
      head: [headers],
      body: data,
      includeHiddenHtml: false,
      theme: ['grid'],

    });

    doc.save(filename)

  }

  PrintPDF(id, filename, data, headers) {
    debugger

    //var doc = new jsPDF('p','pt');
    var doc: any
    var header = function (data) {
      doc.setFontSize(12);
      doc.setTextColor(40);
      doc.setFontStyle('normal');
      doc.text("", data.settings.margin.left, 50);
    };


    doc.autoTable({
      beforePageContent: header,
      margin: {
        top: 30,
        right: 10,
      },
      startY: doc.autoTableEndPosY() + 20,
      head: [headers],
      body: data,
      includeHiddenHtml: false,
      theme: ['grid'],
      styles: { CellWidth: 'auto' },
    });

    /*   var doc = new jsPDF({ putOnlyUsedFonts: true, orientation: 'landscape' });
      doc.table(1, 1, data,  { autoSize: true }); */

    doc.save(filename)

  }
}
