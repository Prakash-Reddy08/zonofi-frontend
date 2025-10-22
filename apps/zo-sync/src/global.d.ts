declare global {
  interface Window {
    electron: {
      getStockItems: ({ hostname, xmlReqData, workspaceId }) => Promise<any>;
      getVoucherStockItems: ({
        hostname,
        xmlReqData,
        workspaceId,
      }) => Promise<any>;
      getStockGroups: ({ hostname, xmlReqData }) => Promise<any>;
      getTallyVoucherCustomers: ({
        hostname,
        xmlReqData,
        workspaceId,
      }) => Promise<any>;
      getCustomers: ({ hostname, xmlReqData, workspaceId }) => Promise<any>;
      getVouchers: ({ hostname, xmlReqData, workspaceId }) => Promise<any>;
      getTrailBalance: ({ hostname, xmlReqData, workspaceId }) => Promise<any>;
      getVoucherAlterIds: ({ hostname, xmlReqData }) => Promise<any>;
      getVoucherAlterIdsAfter: ({ hostname, xmlReqData }) => Promise<any>;
      getCompanies: ({ hostname, xmlReqData }) => Promise<any>;
      getInvoices: ({ hostname, xmlReqData }) => Promise<any>;
      getCustomerGroups: ({ hostname, xmlReqData }) => Promise<any>;
      gettallySalesOrderInsert: ({ hostname, xmlReqData }) => Promise<any>;
      getTallySalesOrderVoucher: ({ hostname, xmlReqData }) => Promise<any>;
      selectFolder: () => Promise<any>;
      selectSalesFolder: () => Promise<any>;
      selectInvoicedFolder: () => Promise<any>;
      selectInvoicedFolderCustom: () => Promise<any>;
      getLocalInvoiceFiles: ({ folderPath }) => Promise<any>;
      getLocalFiles: ({ folderPath }) => Promise<any>;
      moveLocalFiles: ({ folderPath }) => Promise<any>;
      moveLocalInvoicesFiles: ({ folderPath }) => Promise<any>;
      getActiveCompanies: ({ hostname, xmlReqData }) => Promise<any>;
      getPreferences: () => Promise<any>;
      setPreferences: ({ preferences }) => Promise<any>;
      setAlterId1: ({ workspaceId }) => Promise<any>;
      setAlterId2: ({ workspaceId }) => Promise<any>;
      setAlterId3: ({ workspaceId }) => Promise<any>;
      setAlterId4: ({ workspaceId }) => Promise<any>;
      voucherNumbersReset: () => Promise<any>;
      initializeAutomaticSync: () => Promise<any>;
      setDate: () => Promise<any>;
      setDateVoucherProduct: () => Promise<any>;
      logCompany: ({ logCompany }) => Promise<any>;
      setAlterId5: ({ workspaceId }) => Promise<any>;
      saveSalesOrdersCSV: (
        event: string,
        data: any
      ) => Promise<{ success: boolean; filePath?: string }>;
      saveSalesOrdersJson: (saveResult: {
        syncType: string;
        orders: any[];
      }) => Promise<any>;
    };
  }
}
