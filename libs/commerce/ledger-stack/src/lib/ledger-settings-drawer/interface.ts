import { TransactionTypeEnum } from '@zonofi/seller-rtk-store';

export interface TransactionType {
  id: string;
  code?: string;
  txnType: 'CN' | 'DN' | 'both' | null;
  type: TransactionTypeEnum | null;
  name: string;
  displayName?: string;
  description: string;
}

export interface TxnRow extends TransactionType {
  canBeEdited: boolean;
  rowId: string;
  hasDuplicate: boolean;
}
