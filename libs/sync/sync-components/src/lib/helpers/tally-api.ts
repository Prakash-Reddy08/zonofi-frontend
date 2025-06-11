export interface TallyAPIProductsCustomersProps {
  workspaceId: string;
  config: any;
  selectedCompany?: string;
}

export interface TallyAPIVouchersProps {
  workspaceId: string;
  config: any;
  selectedCompany?: string;
  uploadVoucherDataCallback?: (data: any) => void;
}
