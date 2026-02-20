
export interface Validator {
  name: string;
  validator: any;
  message: string;
}
export interface FieldConfig {
  size: any;
  TableName:string;
  LabelName?: string;
  DataType: string;
  DefaultValues:any;
  DisplayExpr?: string;
  ValueExpr?: any;
  inputType?: string;
  options?: string[];
  collections?: any;
  Validations?: Validator[];
  selectedItems:any;
  SelectionChange:any;
  LabelLocation:any;
  disabled:boolean;
  maxLength:any;
  width:any;
}

export interface IComp {
  text: string;
  event: any;
}

export interface ImageCroppedEvent {
  base64?: string | null;
  file?: Blob | null;
  width: number;
  height: number;
  }