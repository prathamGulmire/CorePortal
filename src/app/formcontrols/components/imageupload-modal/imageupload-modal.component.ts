import { Component, OnInit, Input } from '@angular/core';
import { ModalDismissReasons, NgbModal } from '@ng-bootstrap/ng-bootstrap';
 

@Component({
  selector: 'app-imageupload-modal',
  templateUrl: './imageupload-modal.component.html',
  styleUrls: ['./imageupload-modal.component.css']
})
export class ImageuploadModalComponent implements OnInit {
  closeResult: string;
@Input() field:any;
@Input() group:any;
  croppedImage: string; imageChangedEvent: any = '';
  popupVisible: boolean;
  constructor(private modalService:NgbModal) { }

  ngOnInit() {
  }
  open(content) {
    this.modalService.open(content, {ariaLabelledBy: 'modal-basic-title'}).result.then((result) => {
      this.closeResult = `Closed with: ${result}`;
    }, (reason) => {
      this.closeResult = `Dismissed ${this.getDismissReason(reason)}`;
    });
  }
  
  private getDismissReason(reason: any): string {
    if (reason === ModalDismissReasons.ESC) {
      return 'by pressing ESC';
    } else if (reason === ModalDismissReasons.BACKDROP_CLICK) {
      return 'by clicking on a backdrop';
    } else {
      return  `with: ${reason}`;
    }
  }
  showInfo(event) {
  
    this.popupVisible = true;
}
  fileChangeEvent(event: any): void {
    this. imageChangedEvent = event;
}
imageLoaded() {
  
}
cropperReady() {
    // cropper ready
}
loadImageFailed() {
    // show message
}

}


