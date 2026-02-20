import { Component, OnInit, Input, Output ,EventEmitter} from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalComponent implements OnInit {
@Input()showFilterWindow:boolean=false;
@Input()modalTitle:string='';
@Input()fields: any;
@Output()hide:EventEmitter<any>=new EventEmitter<any>();
  constructor() { }

  ngOnInit() {
    
  }

  hideModal(){
    this.hide.emit();
  }

}
