export interface InviteIds {
    inviteId?: string;
    profilePic?: string;
    companyName?: string;
  }
export interface RemindersFrequency {
    weekDay?: string;
    monthDay?: number;
    scheduleType?: string;
}
  
export interface ReminderPayload {
    isSMS?: boolean;
    isEmail?: boolean;
    isWhatsapp?: boolean;
    scheduledTime?: string;
    triggerAmount?: number;
    inviteIds?: InviteIds[];
    reminderFrequency?: RemindersFrequency[];
}

export interface CustomerListResponse {
    records?: Customer[];
    totalCount: number | null;
    startRecord: number | null;
    endRecord: number | null;
  }
  
  export interface BankAccount {
    id: string;
    createdDate: string;
    updatedDate: string;
    workspaceId: string;
    accountNumber: string;
    accountHolderName: string;
    IFSCCode: string;
    bankName: string;
    bankCity: string;
    bankStateCode: string;
    bankCountryCode: string;
    utr: string;
    branch: string;
    micr: string;
    accessType: string;
    upiId: string;
    isUsedForSettlement: boolean;
    isUsedForCashBack: boolean;
    status: string;
  }
  
  export interface Profile {
    id: string;
  }
  
  export interface LastPayment {
    id: string;
    createdDate: Date;
    updatedDate: Date;
    sellerWorkspaceId: string;
    buyerWorkspaceId: string;
    inviteId: string;
    paymentDate: Date;
    amountPaid: number;
    allocatedAmount: number;
    currencyCode: string;
    status: string;
    paymentType: string;
    paymentMode: string;
    paymentProvider?: any;
    proofOfPayment?: any;
    approvedBy?: any;
    createdBy: string;
    paymentRefCode: string;
    instrumentNumber?: any;
    instrumentDate?: any;
    bankName?: any;
    bankAccountNumber?: any;
    bankReference?: any;
    channel?: any;
    cardNumber?: any;
    cardNetwork?: any;
    cardType?: any;
    bankCode?: any;
    upiId?: any;
    narration: string;
    source: string;
    teamMemberId: string;
  }
  export interface DueInvoice {
    id: string;
    createdDate: Date;
    updatedDate: Date;
    referenceInvoiceNumber: string;
    supTyp: string;
    invoiceDate: Date;
    dueDate: Date;
    invoiceAmount: number;
    paidAmount: number;
    irn: string;
    customerName: string;
    docType: string;
    gstin?: any;
    docNumber: string;
    status: string;
    invoiceStatus: string;
    workspaceId: string;
    inviteId: string;
    linkedWorkspacesId: string;
  }
  
  export interface PartyAccountBook {
    overdueAmount: number;
    lastPayment: LastPayment;
    dueInvoice: DueInvoice;
    totalCredit?: number;
    totalDebit?: number;
    openingBalance?: number;
    outStandingBalance?: number;
  }
  
  export interface Ledger {
    id: string;
    transactionDate: string;
    createdDate: string;
    updatedDate: string;
    sellerWorkspaceId: string;
    buyerWorkspaceId: string;
    inviteId: string;
    docNumber: string;
    narration: string;
    creditAmount: number;
    debitAmount: number;
    balance: number;
    transactionType: string;
  }
  
  export interface LedgerListResponse {
    partyAccountBook: Ledger[];
    totalPartyAccountBook: number;
    startRecord: number;
    endRecord: number;
    statusCode: number;
    responseStatus: string;
  }
  
  export interface Visits {
    id: string;
    createdDate: string;
    updatedDate: string;
    userId: string;
    customerId: string;
    lat: string;
    lng: string;
    visitedDateTime?: string;
  }
  
  export interface CustomerInvoicesEntity {
    id: string;
    createdDate: string;
    updatedDate: string;
    referenceInvoiceNumber: string;
    supTyp: string;
    invoiceDate: string;
    invoiceAmount: number;
    irn: string;
    customerName: string;
    customerPhoneNumber?: string;
    docType: string;
    docNumber: string;
    invoiceStatus: string;
    workspaceId: string;
    inviteId: string;
    linkedWorkspacesId: string;
    eInvoice?: null[] | null;
    payments: any[];
    isSelected?: boolean;
    paidAmount?: string;
    dueDate: string;
    pendingAmount?: string;
    amountCleared: number;
    status: string;
    outStandingAmount: 0;
  }
  export interface CustomerPaymentInvoices {
    invoices?: CustomerInvoicesEntity[] | null;
    totalInvoices: number;
    startRecord: number;
    endRecord: number;
    pageNo: number;
  }
  
  export interface AccountDetails {
    virtualVpaId: string;
    vAccountId: string;
    inviteId: string;
    upi: string;
    accountNumber: string;
    ifsc: string;
    qrCode: string;
    statusCode: number;
    responseStatus: string;
  }
  
  export interface MessageHistory {
    id: string;
    createdDate: string;
    updatedDate: string;
    eventType?: string;
    inviteId: string;
    workspaceId: string;
    sentMessageCount: number;
    deleveredMessageCount: number;
    failedMessageCount: number;
    lastFailedMessageTime?: string;
    lastSuccessMessageTime: string;
    lastMessageBody: string;
  }

  export interface CustomerPaymentErrorDetails {
    orderAmount?: string;
    orderId?: string;
    paymentMode?: string;
    referenceId?: string;
    signature?: string;
    txMsg?: string;
    txStatus?: string;
    txTime?: string;
  }

  export interface CustomerPaymentsTransactionsEntity {
    id: string;
    transactionId: number;
    customerName: string;
    transactionDate: string;
    amountPaid: number;
    paymentType: string;
    paymentMode: string;
    paymentRefCode: string;
    instrumentNumber: string;
    instrumentDate: string;
    bankName: string;
    narration?: string;
    inviteId: string;
    workspaceId: string;
    status: string;
    createdDate: string;
    updatedDate: string;
    invoices?: string[];
    paymentInvoiceMap?: {
      invoice: CustomerInvoicesEntity;
      amountCleared: number;
    }[];
    teamMemberId: string;
    channel?: string;
    cardNumber?: string;
    cardNetwork?: string;
    cardType?: string;
    upiId?: string;
    bankAccountNumber?: string;
    bankCode?: string;
    paymentId?: string;
    cardCountry: string;
    collectedBy?: string;
    paymentDate?: string;
    errorDetails?: {
      responseCode: string;
      paymentResponseMsg: string;
      paymentResponse: CustomerPaymentErrorDetails;
    };
    bankReference?: string;
  }

  export interface PaymentTransactions {
    payments?: CustomerPaymentsTransactionsEntity[] | null;
    total: number;
    startRecord: number;
    endRecord: number;
    pageNo?: number;
  }

  export interface Customer {
    id: string;
    phone?: string;
    senderUserId: string;
    senderWorkspaceId: string;
    status: string;
    createdDate: string;
    updatedDate: string;
    gstin?: string;
    businessPAN?: string;
    distributorCode: string;
    postalCode?: string;
    physicalAddress?: string;
    companyName: string;
    stateId?: string;
    countryId?: string;
    mobile?: string;
    cityName?: string;
    name?: string;
    email?: string;
    spaceName?: string;
    address: string;
    profilePic: string;
    wgstin?: string;
    workspaceMembersCount: number;
    bankAccount: BankAccount;
    profile: Profile;
    sellerWorkspaceId: string;
    inviteId: string;
    city: string;
    totalDebit: number;
    totalCredit: number;
    outStandingBalance: number;
    openingBalance: number;
    overdueAmount: number;
    partyAccountBook: PartyAccountBook;
    lastPayment: LastPayment;
    dueInvoice: DueInvoice;
    Ledger: LedgerListResponse;
    visits: Visits[];
    accountDetails: AccountDetails;
    Invoices: CustomerPaymentInvoices;
    Payments: PaymentTransactions;
    messageHistory?: MessageHistory;
    customerCode?: string;
    lastPaymentDate?: Date;
    dueDate?: Date;
    isSelected?: boolean;
  }
  
  export interface CustomerPartyAccount {
    customers: Customer[];
    totalRecords: number;
    startRecord: number;
    endRecord: number;
    statusCode: number;
    responseStatus: string;
  }