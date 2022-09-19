import { progressInvoiceAdapter } from './ProgressInvoiceSlice';
import { store } from '../../../root/ReduxStore';

export const invoiceSelectors = progressInvoiceAdapter.getSelectors(
  //@ts-ignore
  (state) => state.progressInvoices
);

export const invoiceNativeSelectors = progressInvoiceAdapter.getSelectors();

export const getAllProgressInvoices = (progressInvoices) => {
  if (!progressInvoices) {
    progressInvoices = store.getState().invoicesData.progressInvoices;
  }
  return invoiceNativeSelectors.selectAll(progressInvoices);
};
export const getAllProgressInvoiceIds = (progressInvoices) => {
  return invoiceNativeSelectors.selectIds(progressInvoices);
};
export const getProgressInvoiceById = (id, progressInvoices) => {
  if (!progressInvoices) {
    progressInvoices = store.getState().invoicesData.progressInvoices;
  }
  return invoiceNativeSelectors.selectById(progressInvoices, id);
};
export const getProgressInvoicesCount = (progressInvoices) => {
  if (!progressInvoices) {
    progressInvoices = store.getState().invoicesData.progressInvoices;
  }
  return invoiceNativeSelectors.selectTotal(progressInvoices);
};
