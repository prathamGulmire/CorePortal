import { Component, OnInit, Input, Output ,EventEmitter} from '@angular/core';
import { Configuration } from './../../../app.constants';
import { Validators,FormControl, NgForm, FormGroup, FormBuilder} from "@angular/forms";
@Component({
  selector: 'app-filter-window',
  templateUrl: './filter-window.component.html',
  styleUrls: ['./filter-window.component.css']
})
export class FilterWindowComponent implements OnInit {
  @Input()showFilterWindow:boolean=false;
  @Input()fields:any=[];
  @Output()Add:EventEmitter<any>=new EventEmitter();
  @Output()Hide:EventEmitter<any>=new EventEmitter();
  ColsData:any=[];
  Form: FormGroup;
  formValidation:any;
  ColumnData:any=[];
    constructor(private fb: FormBuilder,private Configuration:Configuration) { }
  
    ngOnInit() {debugger
      var temp:any={};
     this.Form=this.Configuration.createControl(this.fb,[],this.fields,this.formValidation);
    
    }
    
    hideModal(e){
      this.showFilterWindow=false;
      this.Hide.emit();
    }
    AddCol() {debugger
  
      this.Configuration.onSubmit(this.Form,this.fields);
      if(this.Form.value.error==false){
       this.Add.emit(this.Form.value);
      }
    }
  }
  