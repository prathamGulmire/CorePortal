import { Component, OnInit,Input,Output,EventEmitter} from '@angular/core';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']

})
export class NotificationComponent implements OnInit {
 @Input()msg:string;
 @Input()type:string="success";
 @Output() close = new EventEmitter<void>();
 
 isVisible: boolean = true;

  constructor() {debugger
   this.msg
  }

  ngOnInit(): void {
   // setTimeout(() => this.onClose() , 2000);
  }

  onHiding(event) {debugger
      this.close.emit();
  }

}
