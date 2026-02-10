export interface TallyAPIProductsCustomersProps {
  workspaceId: string;
  config: {
    port: string;
    ipAddress: string;
    isSyncMaster: boolean;
    isSyncVoucher: boolean;
    isSyncCustomerMaster: boolean;
    isProductMaster: boolean;
    isSyncVoucherProductMaster: boolean;
    isVoucherCustomerMaster: boolean;
  };
  selectedCompany: string;
  selectedCompanyGuid?: string;
}

export interface TallyAPIVouchersProps {
  workspaceId: string;
  config: any;
  selectedCompany?: string;
  selectedCompanyGuid?: string;
  uploadVoucherDataCallback?: (data: any) => void;
}
