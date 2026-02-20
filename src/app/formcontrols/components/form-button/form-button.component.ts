import { Component, OnInit, Output, EventEmitter, Input } from "@angular/core";

@Component({
  selector: "form-button",
  template: `
    <div class="ibox-tools">
    <div class="btn-group">
    
    <button *ngIf="AddNewDropdown" data-toggle="dropdown" class="btn btn-md btn-info dropdown-toggle m-t-n-xs mybtn ">
    <span data-toggle="tooltip" data-placement="bottom" title="Add New">
     <i class="fa fa-plus" ></i>
    </span> 
 </button>
 <ul class="dropdown-menu" >
 <li *ngFor="let item of dropdownSource"><a class="dropdown-item" (click)="openWindow()"
 (click)="OnItemClick(item.name)">{{item.name}}</a></li>
 </ul>   
    
      <button *ngIf="saveShow" class="btn btn-md btn-primary m-t-n-xs mybtn"  type="button" 
      data-toggle="tooltip"  data-placement="bottom"  title="Submit" (click)="SaveClick()" >
          <i class="fa fa-save"></i>
      </button>
      <button *ngIf="deleteShow" class="btn btn-md btn-danger m-t-n-xs mybtn"  type="button" 
      (click)="DeleteClick()" data-toggle="tooltip" data-placement="bottom" title="Delete" [disabled]="false">
          <i class="fa fa-trash-o"></i>
      </button>


      <button class="btn btn-md btn-success m-t-n-xs " type="button" (click)="closeWindow()">
          <i class="fa fa-times"></i>
      </button>
      
      
    </div>
  </div>
`,

  styles: []
})
export class FormButtonComponent implements OnInit {
  @Input() saveShow:boolean=true;
  @Input() deleteShow:boolean=true;
  @Input() stageShow:boolean=false;
  @Input() showpopupWindow:boolean=true;
  @Input() AddNewDropdown:boolean=false;
  @Input() dropdownSource:any=[];
  @Output() Save: EventEmitter<any> = new EventEmitter<any>();
  @Output() Delete: EventEmitter<any> = new EventEmitter<any>();
  @Output() Close: EventEmitter<any> = new EventEmitter<any>();
  @Output() Open: EventEmitter<any> = new EventEmitter<any>();
  @Output() open: EventEmitter<any> = new EventEmitter<any>();
  defaultVisible: boolean;
  constructor() {   
    this.defaultVisible = false;
  }
  ngOnInit() {
  }
  toggleDefault() {
    debugger;
    this.defaultVisible = !this.defaultVisible;
 } 
  SaveClick(){
    this.Save.emit();
  }
  closeWindow(){
    this.Close.emit();
  }
  openWindow(){
    this.Open.emit();
    
  }
  deleteRecord(){
    this.Delete.emit();
  }
  DeleteClick(){
    this.Delete.emit();
  }
  OnItemClick(Item){debugger
    this.open.emit(Item);
    
  }
}
