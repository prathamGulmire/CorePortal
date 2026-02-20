import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-delete-confirmation',
  templateUrl: './delete-confirmation.component.html',
  styleUrls: ['./delete-confirmation.component.css']
})
export class DeleteConfirmationComponent implements OnInit {
  @Output() No = new EventEmitter<void>();
  @Output() Yes = new EventEmitter<void>();
  showModal:boolean=true;
  constructor() { }

  ngOnInit() {
  }

  public hide(){debugger
    this.showModal=false;
  }


  NoClick(){
    this.No.emit();
  }

  YesClick(){
    this.Yes.emit();
  }

}
