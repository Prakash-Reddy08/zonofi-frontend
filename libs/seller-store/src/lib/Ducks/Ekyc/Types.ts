// export interface EkycPayload {
//     isKycDone: boolean;
//     workspaceId: string;
//     kycSteps: kycSteps[];
// }
// interface kycSteps {
//     kycStepType: string;
//     panNumber: string;
//     panCardPhotoUrl: string;
//     aadharNumber: string;
//     bankAccountNumber: string;
//     ifscCode: string;
//     gstNumber: string;
//     isApproved: boolean;
// }
export interface EkycPayload {
    adhaarNumber: string;
    approvedAt: string;
    createdDate: string;
    documentDate: string;
    fileName: string;
    gstNumber: string;
    id: string;
    ipAddress: string;
    kycStepStatus: string;
    kycStepType: string;
    panNumber: string;
    rejectedAt: string;
    remark: string;
    remarkBy: string;
    updatedDate: string;
    uploadedBy: string;
    panCardPhotoUrl: string;
    bankAccountNumber: string;
    ifscCode: string;
    isApproved: boolean;
}

