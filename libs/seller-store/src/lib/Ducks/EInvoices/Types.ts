export interface Invoice {
  id: string;
  avatar: string;
  company: string;
  firstName: string;
  isTappitUser: boolean;
  isWebUser: boolean;
  lastAccessedTime: number;
  lastName: string;
  mobile: string;
  name: string;
  registeredOn: number;
  invoiceNumber: string;
  systemLastName: string;
}


export interface ProgressInvoice {
  id: string;
  data: any;
  status: string;
  errorMessage: any;
}
