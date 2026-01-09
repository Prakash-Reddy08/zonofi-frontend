import { DynamicParamNode } from './pdf-template';

export const invoiceDynamicParams: DynamicParamNode[] = [
  {
    label: 'Seller Details',
    key: 'sellerDetails',
    children: [
      { label: 'companyName', key: 'companyName' },
      { label: 'address', key: 'address' },
      { label: 'email', key: 'email' },
      { label: 'stateName', key: 'stateName' },
      { label: 'stateCode', key: 'stateCode' },
      { label: 'countryName', key: 'countryName' },
      { label: 'gst', key: 'gst' },
      { label: 'mobile', key: 'mobile' },
      { label: 'pin', key: 'pin' },
    ],
  },
  {
    label: 'Customer Details',
    key: 'customerDetails',
    children: [
      { label: 'name', key: 'name' },
      { label: 'address', key: 'address' },
      { label: 'cityName', key: 'cityName' },
      { label: 'gst', key: 'gst' },
      { label: 'stateName', key: 'stateName' },
      { label: 'stateCode', key: 'stateCode' },
      { label: 'countryName', key: 'countryName' },
      { label: 'contactPerson', key: 'contactPerson' },
      { label: 'contactNumber', key: 'contactNumber' },
      { label: 'fssai', key: 'fssai' },
      { label: 'pin', key: 'pin' },
    ],
  },
  {
    label: 'Consignee Details',
    key: 'consigneeDetails',
    children: [
      { label: 'name', key: 'name' },
      { label: 'address', key: 'address' },
      { label: 'stateName', key: 'stateName' },
      { label: 'stateCode', key: 'stateCode' },
      { label: 'gst', key: 'gst' },
    ],
  },

  { label: 'IRN', key: 'irn' },

  {
    label: 'Ack Details',
    key: 'ackDetails',
    children: [
      { label: 'no', key: 'no' },
      { label: 'date', key: 'date' },
    ],
  },

  {
    label: 'Invoice Details',
    key: 'invoiceDetails',
    children: [
      { label: 'invoiceNumber', key: 'invoiceNumber' },
      { label: 'amount', key: 'amount' },
      { label: 'invoiceAmountInWords', key: 'invoiceAmountInWords' },
      { label: 'referenceOrderNumber', key: 'referenceOrderNumber' },
      { label: 'invoiceDate', key: 'invoiceDate' },
    ],
  },

  { label: 'Tax And Charges', key: 'taxAndCharges' },

  {
    label: 'Invoice Lines',
    key: 'invoiceLines',
    children: [
      { label: 'productName', key: 'productName' },
      { label: 'hsnCode', key: 'hsnCode' },
      { label: 'quantity', key: 'quantity' },
      { label: 'unitPrice', key: 'unitPrice' },
      { label: 'lineTotal', key: 'lineTotal' },
    ],
  },

  { label: 'Total Quantity', key: 'totalQuantity' },
  { label: 'Total Central Tax Amount', key: 'totalCentralTaxAmount' },
  { label: 'Total State Tax Amount', key: 'totalStateTaxAmount' },
  { label: 'Individual Invoices', key: 'individualInvoices' },

  {
    label: 'Dispatch Data',
    key: 'dispatchData',
    children: [
      { label: 'docNumber', key: 'docNumber' },
      { label: 'dispatchDate', key: 'dispatchDate' },
      { label: 'transporterName', key: 'transporterName' },
      { label: 'lrNumber', key: 'lrNumber' },
    ],
  },

  { label: 'Total Taxable Value', key: 'totalTaxableValue' },
  { label: 'Total Taxable Value In Words', key: 'totalTaxableValueInWords' },
  { label: 'ERP Order Numbers', key: 'erpOrderNumbers' },
  { label: 'Total Integrated Tax Amount', key: 'totalIntegratedTaxAmount' },
  { label: 'IRN QR Image', key: 'irnQrImage' },
];
