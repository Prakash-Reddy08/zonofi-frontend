export interface PaymentReminderItem {
  id: string;
  reminderDueOption: string;
  reminderDueTime: string;
  timeMeridian: string;
  noOfDays: string;
}

export interface ToastMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
}

export enum ToastType {
  WARNING = 'WARNING',
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}
