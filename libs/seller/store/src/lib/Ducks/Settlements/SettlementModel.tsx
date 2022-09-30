export interface SettlementDetails {
    id: string;
    paymentRequestId: string;
    customerName: string;
    customerCode: string;
    paymentDate: Date;
    paymentRefCode: string;
    amountPaid: number;
    paymentType: string;
    paymentMode: string;
    upiId: string;
    inviteId: string;
    sellerWorkspaceId: string;
    buyerWorkspaceId: string;
    status: string;
    createdDate: string;
    updatedDate: string;
    currencyCode: string;
    instrumentNumber?: any;
    instrumentDate?: any;
    bankName?: any;
    bankAccountNumber?: any;
    narration?: any;
    teamMemberId?: any;
    teamMemberName: string;
    source: string;
    settlementDate?: any;
    settlementStatus: string;
    settlementUtr: string;
    transferId: string;
  }
  export interface SettlementResponse {
    settlements: Settlement[]
    total: number
    startRecord: number
    endRecord: number
    statusCode: number
    responseStatus: string
  }
  
   interface Settlement {
    id: string
    settlementDate?: string
    createdDate: string
    updatedDate: string
    sellerWorkspaceId: string
    buyerWorkspaceId: any
    inviteId: string
    settlementStatus: string
    settlementUtr: string
    settlementAmount: number
    transferUtr: string
    transferId: string
    paymentsSettledCount: number
    payments: Payment[]
  }
  
   interface Payment {
    id: string
    paymentRequestId: string
    customerName: string
    customerCode: string
    paymentDate: string
    paymentRefCode: string
    amountPaid: number
    paymentType: string
    paymentMode: string
    upiId: string
    inviteId: string
    sellerWorkspaceId: string
    buyerWorkspaceId: any
    status: string
    createdDate: string
    updatedDate: string
    currencyCode: string
    instrumentNumber: any
    instrumentDate: any
    bankName: any
    bankAccountNumber: any
    narration: any
    teamMemberId: any
    teamMemberName: string
    source: string
  }
  
  