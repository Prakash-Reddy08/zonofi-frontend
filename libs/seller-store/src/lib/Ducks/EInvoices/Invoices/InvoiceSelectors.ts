import { InvoiceAdapter } from './InvoiceSlice';
import { store } from '../../../root/ReduxStore';

export const invoiceSelectors = InvoiceAdapter.getSelectors(
  //@ts-ignore
  (state) => state.invoices
);

export const invoiceNativeSelectors = InvoiceAdapter.getSelectors();

export const getAllInvoices = (invoices) => {
  if (!invoices) {
    invoices = store.getState().invoicesData.invoices;
  }
  return invoiceNativeSelectors.selectAll(invoices);
};
export const getAllInvoiceIds = (invoices) => {
  return invoiceNativeSelectors.selectIds(invoices);
};
export const getInvoiceById = (id, invoices) => {
  if (!invoices) {
    invoices = store.getState().invoicesData.invoices;
  }
  return invoiceNativeSelectors.selectById(invoices, id);
};
export const getInvoicesCount = (invoices) => {
  if (!invoices) {
    invoices = store.getState().invoicesData.invoices;
  }
  return invoiceNativeSelectors.selectTotal(invoices);
};
