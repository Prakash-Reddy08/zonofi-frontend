import React from 'react';
import { Worker, Viewer, SpecialZoomLevel } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/highlight/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';
import './invoice-pdf-viewer.scss';
import CustomSelect from './components/custom-select';
import { useInvoicePDFViewer } from './hooks/use-invoice-pdf-viewer';
import { SHARED_SVGS } from '@zonofi/shared';

export const InvoicePdfViewer: React.FC = () => {
  const {
    defaultLayoutPluginInstance,
    highlightPluginInstance,
    pdfUrl,
    invoiceDetailsOptions,
    getInvoiceTemplateAPIResponse,
    updateOptionsAndGetCoordinates,
  } = useInvoicePDFViewer();
  return (
    <div className="invoice-pdf-viewer">
      {getInvoiceTemplateAPIResponse?.isFetching ? (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '100%',
            width: '100%',
          }}
        >
          Loading
        </div>
      ) : (
        <>
          <div className="invoice-pdf-viewer-content">
            <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
              <Viewer
                fileUrl={pdfUrl}
                plugins={[highlightPluginInstance]}
                defaultScale={SpecialZoomLevel.PageWidth}
                renderLoader={() => <div>Loading...</div>}
              />
            </Worker>
          </div>
          <div className="invoice-pdf-viewer-right-panel">
            <div className="invoice-details-heading primary-font-bold">
              <img src={SHARED_SVGS.InvoicePDF} alt="" /> Invoice Details
            </div>
            <div className="pdf-right-horizontal-line"></div>
            {invoiceDetailsOptions.map((option, index) => (
              <CustomSelect
                key={index}
                label={option.label}
                required={option.required}
                value={option.selectedOption}
                options={option.options}
                onSelectValue={(val: string) => {
                  updateOptionsAndGetCoordinates(val, index);
                }}
                color={option.color}
                extractedValue={option.extractedValue}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
