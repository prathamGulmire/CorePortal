import { Component, OnInit, Output,EventEmitter, Input } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig,IComp } from "../../field.interface";
@Component({
  selector: "app-fileupload",
  template: `
          <div class="form-group" >
          
          <label for="Name">{{field.LabelName}}</label>
         
          <div class="col-md-12">
          <input type="file" name="image" (change)="fileProgress($event)" #file />
          </div>
          <div *ngIf="fileUploadProgress">
              Upload progress: {{ fileUploadProgress }}
          </div>
          <div class="image-preview mb-3" *ngIf="previewUrl">
              <img [src]="previewUrl" height="150" width="150"/>                 
          </div>
          <div class="mb-3" *ngIf="uploadedFilePath">
              {{uploadedFilePath}}
          </div>
          </div>
            
`,
  styles: []
})
export class FileuploadComponent implements OnInit {
  @Input()field: any;
  @Input()group: FormGroup;
  Data:any;
  IsEmit:boolean;
  ValueExpr:any;
  fileData: File = null;
  previewUrl:any = null;
  fileUploadProgress: string = null;
  uploadedFilePath: string = null;
  imageError: string;
  isImageSaved: boolean;
  cardImageBase64: string;

  constructor() {}
  text: string;
 // event: any;
  ngOnInit() {
    this.ValueExpr=this.field.ValueExpr;
  }

  fileProgress(fileInput: any) {debugger
    this.fileData = <File>fileInput.target.files[0];
    this.group.get(this.field.ValueExpr).setValue(this.fileData);
    this.preview();
  }
  preview() {
    var mimeType = this.fileData.type;
    debugger;
    console.log(mimeType);
    if (mimeType.match(/image\/*/) == null) {
      //this.fileData.name="";
      this.fileData=null;
      return;
  }

  var reader = new FileReader();      
    reader.readAsDataURL(this.fileData); 
    reader.onload = (_event) => { 
      this.previewUrl = reader.result; 
    }
  }

  fileChangeEvent(fileInput: any) {
    this.imageError = null;
    if (fileInput.target.files && fileInput.target.files[0]) {
        // Size Filter Bytes
        const max_size = 20971520;
        const allowed_types = ['image/png', 'image/jpeg'];
        const max_height = 15200;
        const max_width = 25600;

        if (fileInput.target.files[0].size > max_size) {
            this.imageError =
                'Maximum size allowed is ' + max_size / 1000 + 'Mb';

            return false;
        }

    /*     if (!_.includes(allowed_types, fileInput.target.files[0].type)) {
            this.imageError = 'Only Images are allowed ( JPG | PNG )';
            return false;
        } */
        const reader = new FileReader();
        reader.onload = (e: any) => {
            const image = new Image();
            image.src = e.target.result;
            image.onload = rs => {
                const img_height = rs.currentTarget['height'];
                const img_width = rs.currentTarget['width'];

                console.log(img_height, img_width);


                if (img_height > max_height && img_width > max_width) {
                    this.imageError =
                        'Maximum dimentions allowed ' +
                        max_height +
                        '*' +
                        max_width +
                        'px';
                    return false;
                } else {
                    const imgBase64Path = e.target.result;
                    this.cardImageBase64 = imgBase64Path;
                    this.isImageSaved = true;
                    // this.previewImagePath = imgBase64Path;
                }
            };
        };

        reader.readAsDataURL(fileInput.target.files[0]);
    }
}


}
