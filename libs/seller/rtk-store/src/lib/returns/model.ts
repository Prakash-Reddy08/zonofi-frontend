export interface Returns {
  id: number;
  documentDate: string;
  customerName: string;
  customerId?: string;
  status: string;
  returnOrderNo: string;
  erpOrderNumber: string;
  returnAmt: string;
  batchCount: number;
  importSource: string;
}

export interface ReturnDrafts{
  id: number;
  documentDate: string;
  customerName: string;
  customerId?: string;
  status: string;
  returnOrderNo: string;
  erpOrderNumber: string;
  returnAmt: string;
  batchCount: number;
  importSource: string;
  templateNotFound:boolean;
  ticketCreated:boolean;
}
export interface ReturnDetailsData {
  data: {
    id: number;
    createOn: string;
    erpOrderNumber: string;
    importSource: string;
    skuCount: number;
    returnAmt: string;
    customerName: string;
    divisions: Division[];
    returns: ReturnDetails[];
    totalRecords:number;
    startRecord:number;
    endRecord:number;
  };
}

 interface Division {
  divisionId: string;
  divisionName: string;
}

export interface ReturnDetails {
  batchNumber: string;
  status: string;
  title: string;
  skuCode: string;
  quantity: number;
  expiryDate: string;
  invoiceNumber: string;
  pts: string;
  category: string;
  cfaType: string;
  cfaRemarks: string;
}

