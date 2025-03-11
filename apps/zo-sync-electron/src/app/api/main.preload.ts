import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electron', {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  platform: process.platform,
  getStockItems: async (payload) =>
    ipcRenderer.invoke('getStockItems', payload),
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
  gettallySalesOrderInsert: async (payload) => ipcRenderer.invoke('gettallySalesOrderInsert',payload),
  getTallySalesOrderVoucher: async (payload) => ipcRenderer.invoke('getTallySalesOrderVoucher',payload),
  selectFolder: async () => ipcRenderer.invoke('selectFolder'),
  selectSalesFolder: async () => ipcRenderer.invoke('selectSalesFolder'),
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
  saveSalesOrdersCSV: async (payload) => ipcRenderer.invoke('saveSalesOrdersCSV', payload),
  onSyncData: (callback) =>
    ipcRenderer.on('sync-data', (_, data) => {
      console.log('Received sync-data in Preload: ', data);
      if (typeof callback === 'function') callback(data);
    }),
  removeSyncDataListener: (callback) => {
    ipcRenderer.removeListener('sync-data', callback);
  },
  onSyncNow: (callback) =>
    ipcRenderer.on('sync-now', (_, data) => {
      console.log('Received sync-now in Preload: ', data);
      if (typeof callback === 'function') callback(data);
    }),
  removeSyncDataListenerSyncNow: (callback) => {
    ipcRenderer.removeListener('sync-now', callback);
  },
  onTallySalesOrderSync: (callback) =>
    ipcRenderer.on('sync-tallySalesOrder', (_, data) => {
      console.log('Received sync-tallySalesOrder in Preload: ', data);
      if (typeof callback === 'function') callback(data);
    }),
  removeSyncDataListenerTallySalesOrder: (callback) => {
    ipcRenderer.removeListener('sync-tallySalesOrder', callback);
  },
  onCustomSalesOrderSync: (callback) =>
    ipcRenderer.on('sync-customSalesOrder', (_, data) => {
      console.log('Received sync-customSalesOrder in Preload: ', data);
      if (typeof callback === 'function') callback(data);
    }),
  removeSyncDataListenerCustomSalesOrder: (callback) => {
    ipcRenderer.removeListener('sync-customSalesOrder', callback);
  },
});
