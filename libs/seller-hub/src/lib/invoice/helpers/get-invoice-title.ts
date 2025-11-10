export const getInvoiceTitle = (sendInvoicesType: string) => {
  if (sendInvoicesType === 'paymentRequest') return 'Send Payment Request';
  else if (sendInvoicesType === 'sendInvoices') return 'Send Invoices';
  else return 'Invoices';
};
