export interface CustomFieldsForm {
  id?: string;
  displayName: string;
  description: string;
  fieldType: { label: string; value: string };
  fieldProps: {
    [key: string]: any;
  };
}

export interface CustomFieldsFormErrors {
  displayName?: ErrorObj;
  description?: ErrorObj;
  fieldType?: ErrorObj;
  fieldProps?: {
    [key: string]: ErrorObj;
  };
}

export interface ErrorObj {
  isError: boolean;
  errorMsg: string;
}

export enum InputTypeEnum {
  ALPHABETIC = '^[A-Za-z]+$',
  ALPHANUMERIC = '^[A-Za-z0-9]+$',
  TEXTBOX = 'TEXTBOX',
}

export enum TimeFormatEnum {
  TWELVEHOUR = '12HR',
  TWENTYFOURHOUR = '24HR',
}

export enum FieldTypeEnum {
  TEXT = 'text',
  NUMBER = 'number',
  DATE = 'date',
  PICKLIST = 'picklist',
  MULTI_PICKLIST = 'multi_picklist',
  TIME = 'time',
}
