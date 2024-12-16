declare global {
  interface Window {
    electron: {
      getStockItems: ({ hostname, xmlReqData }) => Promise<any>;
      getCustomers: ({ hostname, xmlReqData }) => Promise<any>;
      getVouchers: ({ hostname, xmlReqData }) => Promise<any>;
      getCompanies: ({ hostname, xmlReqData }) => Promise<any>;
      selectFolder: () => Promise<any>;
      getLocalFiles: ({ folderPath }) => Promise<any>;
      moveLocalFiles: ({ folderPath }) => Promise<any>;
      getActiveCompanies: ({ hostname, xmlReqData}) => Promise<any>;
      getPreferences: () => Promise<any>;
      setPreferences: ({ preferences }) => Promise<any>;
    };
  }
}
