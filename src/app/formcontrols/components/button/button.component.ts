import { Component, OnInit, Output, EventEmitter, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
@Component({
  selector: "app-button",
  template: `
      
      <div class="text-right" *ngIf="formShow">
          <button class="btn btn-md btn-primary m-t-n-xs mybtn" type="submit" data-toggle="tooltip" data-placement="bottom"  title="Submit" >
              <i class="fa fa-save"></i>
          </button>
          
          <button class="btn btn-md btn-danger m-t-n-xs"  type="button" (click)="Delete()" data-toggle="tooltip"  data-placement="bottom"  title="Delete" >
              <i class="fa fa-trash-o"></i>
          </button>
      </div>
      <button type="submit"  *ngIf="!formShow" class="btn btn-md btn-primary m-t-n-xs"><i class="fa fa-filter" data-toggle="tooltip" data-placement="bottom" title="Apply Filter"></i></button>                  

`,

  styles: []
})
export class ButtonComponent implements OnInit {

  field: FieldConfig;
  group: FormGroup;
  
  @Input() formShow:boolean;
  @Output() delete: EventEmitter<any> = new EventEmitter<any>();
  @Output() Apply: EventEmitter<any> = new EventEmitter<any>();

  constructor() {}
  ngOnInit() {
   
  }

  Delete(){
    this.delete.emit();
  }

  ApplyFilterclick(){
    this.Apply.emit();
  }
}
