import { Component, OnInit, Input } from '@angular/core';



@Component({
  selector: 'app-imageupload',
  templateUrl: './imageupload.component.html',
  styleUrls: ['./imageupload.component.css']
})
export class ImageuploadComponent implements OnInit {
@Input() field:any;
@Input() group:any
  imageChangedEvent: any = '';
    croppedImage: any = '';
    
    fileChangeEvent(event: any): void {
        this.imageChangedEvent = event;
    }
    
    imageLoaded() {
      
    }
    cropperReady() {
        // cropper ready
    }
    loadImageFailed() {
        // show message
    }


  ngOnInit() {
  }

}
