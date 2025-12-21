export interface TransactionType {
  id: string;
  code?: string;
  txnType: 'CN' | 'DN' | null;
  type: TransactionTypeEnum | null;
  name: string;
  displayName?: string;
  description: string;
}

export enum TransactionTypeEnum {
  INVOICE = 'INV',
  PAYMENT = 'PYMNT',
  DEBITNOTE = 'DN',
  CREDITNOTE = 'CN',
  SELLERPAYMENT = 'SPMNT',
  PURCHASEINVOICE = 'PINV',
  JOURNALDEBIT = 'JDR',
  JOURNALCREDIT = 'JCR',
}

export interface TxnRow extends TransactionType {
  canBeEdited: boolean;
  rowId: string;
  hasDuplicate: boolean;
}
