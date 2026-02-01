export interface Company {
  name: string;
  guid: string;
}

export interface SyncConfirmation {
  open: boolean;
  type: 'order' | 'importData';
}

export interface Preferences {
  settings?: {
    companyName?: string;
    companyGuid?: string;
    companyNamePrev?: string;
    companyGuidPrev?: string;
    ipAddress?: string;
    port?: string;
    syncType?: string;
    isInvoicedDocuments?: boolean;
    isProductMaster?: boolean;
    isCustomerMaster?: boolean;
    isVoucherProductMaster?: boolean;
    isVoucherCustomerMaster?: boolean;
    isSalesOrder?: boolean;
    latestAuditLogDate?: number;
    salesOrderDate?: number;
    companies?: Array<{
      name?: string;
      guid?: string;
      isSelected?: boolean;
      isRemoved?: boolean;
      companyCode?: string;
      workSpaceId?: string;
      spaceName?: string;
      companyType?: 'CUSTOM';
      folderPath?: string | boolean;
      salesFolderPath?: string | boolean;
      invoicedFolderPathCustom?: string | boolean;
      isInvoicedDocumentCustom?: boolean;
      isSyncCustomer?: boolean;
      isSyncProducts?: boolean;
      isSyncPriceList?: boolean;
      isSyncInvoices?: boolean;
      isSyncLedger?: boolean;
      isSyncCfa?: boolean;
      isSyncDivisions?: boolean;
      isSyncTrialBalance?: boolean;
      isSyncOrderInbound?: boolean;
      isSyncDispatchInbound?: boolean;
      logRotation?: number;
      startDate?: string;
      isCustomerMaster?: boolean;
      isVoucherCustomerMaster?: boolean;
      isProductMaster?: boolean;
      isVoucherProductMaster?: boolean;
      isSalesOrder?: boolean;
      isInvoicedDocuments?: boolean;
      excludedProductCategories?: string;
      taxMapping?: any;
      isSyncVoucher?: boolean;
      salesOrderDate?: number;
      latestAuditLogDate?: number;
      invoicedFolderPath?: string;
      alterIds?: {
        mapping?: {
          temp_customer_alterid?: string | number | null;
          customer_alterid?: string | number | null;
          temp_vouchers_alterid?: string | number | null;
          voucher_alterid?: string | number | null;
          temp_product_alterid?: string | number | null;
          product_alterid?: string | number | null;
          temp_voucher_customers_alterid?: string | number | null;
          voucher_customer_alterid?: string | number | null;
          temp_voucher_products_alterid?: string | number | null;
          voucher_product_alterid?: string | number | null;
        };
      };
    }>;
    disconnectedCompanies?: Company[];
  };
  userData?: {
    workspaceId?: string;
    selectedErpType?: string;
    code?: string;
  };
}

export interface SalesOrder {
  id: number;
  poFileId: string;
  date: string;
  state: string;
  userType: string;
  documentDate: string;
  customerCode: string;
  customerFirmName: string;
  subTotal: number;
  subTotalWithTax: number;
  taxAmount: number;
  total: number;
  totalWithTax: number;
  cfaCode: string;
  refOrderNumber: string;
  totalQuantity: number;
  discount: number;
  customerPhoneNumber: string;
  poNumber: string;
  lines: any[];
  auditLogData?: {
    auditLogTimestamp: number;
  };
  status?: string;
  syncType?: string;
  error?: string;
}
