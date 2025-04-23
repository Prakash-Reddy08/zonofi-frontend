import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  platform: process.platform,
  getStockItems: async (payload) =>
    ipcRenderer.invoke('getStockItems', payload),
  getVoucherStockItems: async (payload) =>
    ipcRenderer.invoke('getVoucherStockItems', payload),
  getTallyVoucherCustomers: async (payload) =>
    ipcRenderer.invoke('getTallyVoucherCustomers', payload),
  getCustomers: async (payload) => ipcRenderer.invoke('getCustomers', payload),
  getVouchers: async (payload) => ipcRenderer.invoke('getVouchers', payload),
  getVoucherAlterIds: async (payload) =>
    ipcRenderer.invoke('getVoucherAlterIds', payload),
  getVoucherAlterIdsAfter: async (payload) =>
    ipcRenderer.invoke('getVoucherAlterIdsAfter', payload),
  getCompanies: async (payload) => ipcRenderer.invoke('getCompanies', payload),
  getInvoices: async (payload) => ipcRenderer.invoke('getInvoices', payload),
  getCustomerGroups: async (payload) =>
    ipcRenderer.invoke('getInvoices', payload),
  gettallySalesOrderInsert: async (payload) =>
    ipcRenderer.invoke('gettallySalesOrderInsert', payload),
  getTallySalesOrderVoucher: async (payload) =>
    ipcRenderer.invoke('getTallySalesOrderVoucher', payload),
  selectFolder: async () => ipcRenderer.invoke('selectFolder'),
  selectSalesFolder: async () => ipcRenderer.invoke('selectSalesFolder'),
  selectInvoicedFolder: async () => ipcRenderer.invoke('selectInvoicedFolder'),
  selectInvoicedFolderCustom: async () => ipcRenderer.invoke('selectInvoicedFolderCustom'),
  getLocalInvoiceFiles: async (payload) =>
    ipcRenderer.invoke('getLocalInvoiceFiles', payload),
  getLocalFiles: async (payload) =>
    ipcRenderer.invoke('getLocalFiles', payload),
  moveLocalFiles: async (payload) =>
    ipcRenderer.invoke('moveLocalFiles', payload),
  getActiveCompanies: async (payload) =>
    ipcRenderer.invoke('getActiveCompanies', payload),
  getPreferences: async () => ipcRenderer.invoke('getPreferences'),
  setPreferences: async (payload) =>
    ipcRenderer.invoke('setPreferences', payload),
  setAlterId1: async (payload) => ipcRenderer.invoke('setAlterId1', payload),
  setAlterId2: async (payload) => ipcRenderer.invoke('setAlterId2', payload),
  setAlterId3: async (payload) => ipcRenderer.invoke('setAlterId3', payload),
  setAlterId4: async (payload) => ipcRenderer.invoke('setAlterId4', payload),
  setDate: async() => ipcRenderer.invoke('setDate'),
  setDateVoucherProduct: async() => ipcRenderer.invoke('setDateVoucherProduct'),
  setAlterId5: async (payload) => ipcRenderer.invoke('setAlterId5', payload),
  logCompany: async(payload) => ipcRenderer.invoke('logCompany',payload),
  saveSalesOrdersCSV: async (payload) =>
    ipcRenderer.invoke('saveSalesOrdersCSV', payload),
  saveSalesOrdersJson: async (payload) =>
    ipcRenderer.invoke('saveSalesOrdersJson', payload),
  onSyncData: (callback) => {
    ipcRenderer.removeAllListeners('sync-data');
    ipcRenderer.on('sync-data', (_, data) => {
      console.log('Received sync-data in Preload:', data);
      if (typeof callback === 'function') callback(data);
    });
  },
  removeSyncDataListener: () => {
    ipcRenderer.removeAllListeners('sync-data');
  },
   onSyncUploadS3: (callback) => {
    ipcRenderer.removeAllListeners('sync-uploads3');
    ipcRenderer.on('sync-uploads3', (_, data) => {
      console.log('Received sync-uploads3 in Preload:', data);
      if (typeof callback === 'function') callback(data);
    });
  },
  removeSyncUploadS3Listener: () => {
    ipcRenderer.removeAllListeners('sync-uploads3');
  },
  onSyncUploadS3Custom: (callback) => {
    ipcRenderer.removeAllListeners('sync-CustomUploads3');
    ipcRenderer.on('sync-CustomUploads3', (_, data) => {
      console.log('Received sync-CustomUploads3 in Preload:', data);
      if (typeof callback === 'function') callback(data);
    });
  },
  removeSyncUploadS3CustomListener: () => {
    ipcRenderer.removeAllListeners('sync-CustomUploads3');
  },

  onSyncNow: (callback) => {
    ipcRenderer.removeAllListeners('sync-now');
    ipcRenderer.on('sync-now', (_, data) => {
      console.log('Received sync-now in Preload:', data);
      if (typeof callback === 'function') callback(data);
    });
  },
  removeSyncDataListenerSyncNow: () => {
    ipcRenderer.removeAllListeners('sync-now');
  },

  onTallySalesOrderSync: (callback) => {
    ipcRenderer.removeAllListeners('sync-tallySalesOrder');
    ipcRenderer.on('sync-tallySalesOrder', (_, data) => {
      console.log('Received sync-tallySalesOrder in Preload:', data);
      if (typeof callback === 'function') callback(data);
    });
  },
  removeSyncDataListenerTallySalesOrder: () => {
    ipcRenderer.removeAllListeners('sync-tallySalesOrder');
  },

  onCustomSalesOrderSync: (callback) => {
    ipcRenderer.removeAllListeners('sync-customSalesOrder');
    ipcRenderer.on('sync-customSalesOrder', (_, data) => {
      console.log('Received sync-customSalesOrder in Preload:', data);
      if (typeof callback === 'function') callback(data);
    });
  },
  removeSyncDataListenerCustomSalesOrder: () => {
    ipcRenderer.removeAllListeners('sync-customSalesOrder');
  },
  getMetaData: (erpSystemCode) =>
    ipcRenderer.invoke('get-metadata', erpSystemCode),
  getSalesData: (timestamp, erpSystemCode) =>
    ipcRenderer.invoke('get-sales-data', timestamp, erpSystemCode),
});
