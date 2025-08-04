import { Trigger, highlightPlugin } from '@react-pdf-viewer/highlight';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import { useState } from 'react';
import { option } from '@zonofi/zo-components';

export interface HighlightArea {
  pageIndex: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string;
}

export interface InvoiceDetailsOptions {
  label: string;
  options: option[];
  extractedValue: string;
  selectedOption: string;
  color: string;
  required: boolean;
}
const invoiceDetailsDefaultOptions: InvoiceDetailsOptions[] = [
  {
    label: 'Customer Name',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#B784FF',
    required: true,
  },
  {
    label: 'Invoice Number',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#FFCA5E',
    required: true,
  },
  {
    label: 'Invoice Amount',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#79D4AE',
    required: true,
  },
  {
    label: 'Invoice Date',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#EA8066',
    required: true,
  },
  {
    label: 'Due Date',
    options: [],
    extractedValue: '',
    selectedOption: '',
    color: '#7EC8F1',
    required: true,
  },
];
export const useInvoicePDFViewer = () => {
  const pdfUrl =
    'https://zono-digital-qa-media.s3.ap-south-1.amazonaws.com/workspaces/6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf/drive/erp-sync/documents/invoices/pdf-templates/5_2025-04-08.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Credential=AKIA4CMSZ232BKTHJVWW%2F20250804%2Fap-south-1%2Fs3%2Faws4_request&X-Amz-Date=20250804T045818Z&X-Amz-Expires=36000&X-Amz-Signature=1fe36b5f97a15f44e3c3241f4ccd4dd8a23f0ae811031f030e5dea0a12479172&X-Amz-SignedHeaders=host&response-content-disposition=inline&response-content-type=application%2Fpdf&x-amz-checksum-mode=ENABLED&x-id=GetObject';
  const defaultLayoutPluginInstance = defaultLayoutPlugin();
  const highlightPluginInstance = highlightPlugin({
    trigger: Trigger.None,
  });

  const [invoiceDetailsOptions, setInvoiceDetailsOptions] = useState<
    InvoiceDetailsOptions[]
  >(invoiceDetailsDefaultOptions);
  return {
    pdfUrl,
    defaultLayoutPluginInstance,
    highlightPluginInstance,
    invoiceDetailsOptions,
    setInvoiceDetailsOptions,
  };
};
