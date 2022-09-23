export interface Claim {
  id: string;
  documentDate: any;
  customerId: string;
  status: string;
  createdDate: string;
  claimMonth: string;
  claimYear: string;
  claimCode: string;
  claimSubmissionDate: any;
  claimLockTime: string;
  claimedAmount: number;
  approvedAmount: any;
  taxAmount: number;
  invoiceRefNumber: any;
  invoiceDate: any;
  creditNoteNumber: any;
  creditNoteDate: any;
  creditNoteAmount: any;
  ABIApprovalDate: any;
  validatedDate: any;
  irn: any;
  activitiesCount: ActivitiesCount;
  remarks: any[];
}

export interface ActivitiesCount {
  totalActivities: number;
  teamActivities: number;
  claimedActivities: number;
}
