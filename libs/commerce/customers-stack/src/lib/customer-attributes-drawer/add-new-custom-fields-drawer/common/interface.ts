export interface CustomFieldsForm {
  id?: string;
  displayName: string;
  description: string;
  fieldType: {
    label: string;
    value: string;
    icon: React.FunctionComponent<
      React.SVGProps<SVGSVGElement> & {
        title?: string;
      }
    >;
  };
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
  TWELVE_HOUR = 'hh:mm A',
  TWENTY_FOUR_HOUR = 'HH:mm',
}

export enum FieldTypeEnum {
  TEXT = 'text',
  NUMBER = 'number',
  DATE = 'date',
  PICKLIST = 'picklist',
  MULTI_PICKLIST = 'multi_picklist',
  TIME = 'time',
  LIST = 'list',
}

export enum ToastType {
  WARNING = 'WARNING',
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface ErrorToast {
  toastTitle: string;
  toastMsg: string;
  toastOpen: boolean;
  toastType: ToastType;
}
