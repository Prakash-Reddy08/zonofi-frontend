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
