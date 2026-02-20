import { Component, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { FieldConfig } from "../../field.interface";
@Component({
  selector: "app-label",
  template: `
      <div class="form-group">
            <label for="Name" onclick="LabelClick()">{{field.LabelName}}</label>
      </div>
`,
  styles: []
})
export class LabelComponent implements OnInit {
  field: FieldConfig;
  Data:any;
  group: FormGroup;
  constructor() {}
  ngOnInit() {}
  LabelClick(){
    alert("hi");
  }
}
/* <input type="text" class="form-control" id="{{field.ValueExpr}}" [(ngModel)]="Data[field.ValueExpr]"  name="{{field.DisplayExpr}}" #{{field.ValueExpr}}="ngModel" disabled>       */