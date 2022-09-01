export interface EkycModel {
    lastStepVerified: number;
    businessDetails: businessDetails;
    aadharDetails: aadharDetails;
    bankDetails: bankDetails;
  }
  interface businessDetails {
    panCardNumber: string;
    panCardPhotoUrl: string;
  }
  interface aadharDetails {
    aadharNumber: string;
  }
  interface bankDetails {
    accountNumber: string;
    ifscCode: string;
  }