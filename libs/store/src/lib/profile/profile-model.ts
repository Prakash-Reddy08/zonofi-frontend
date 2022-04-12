export interface CashbackLedgerResponse {
    userId: string;
    workspaceId: string;
    mobile: string;
    totalAmount: number;
    items?: (ItemsEntity)[] | null;
    statusCode: number;
    responseStatus: string;
  }
  export interface ItemsEntity {
    transactionId: string;
    type: string;
    amount: number;
    payoutStatus: string;
    createdDate: string;
  }
  

  export interface CoinsTransactionsResponse {
    userId: string;
    workspaceId: string;
    mobile: string;
    totalAmount: number;
    items?: (CoinItemsEntity)[] | null;
    statusCode: number;
    responseStatus: string;
  }
  export interface CoinItemsEntity {
    transactionId: string;
    type: string;
    amount: number;
    action: string;
    createdDate: string;
  }
  