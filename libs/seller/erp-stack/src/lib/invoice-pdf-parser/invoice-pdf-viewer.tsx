import React from 'react';
import { Worker, Viewer, SpecialZoomLevel } from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/highlight/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';
import './invoice-pdf-viewer.scss';
import CustomSelect from './components/custom-select';
import { useInvoicePDFViewer } from './hooks/use-invoice-pdf-viewer';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';

export const InvoicePdfViewer: React.FC = () => {
  const {
    highlightPluginInstance,
    pdfUrl,
    invoiceDetailsOptions,
    getInvoiceTemplateAPIResponse,
    updateOptionsAndGetCoordinates,
    handleEditClick,
    openInvoicePdfUpload,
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
            <div className="invoice-pdf-viewer-content-header">
              <div className="invoice-pdf-viewer-content-header-left">
                <img src={SHARED_SVGS.PdfIcon} alt="" width={40} />
                <span className="invoice-pdf-viewer-content-header-left-text">
                  <div className="invoice-pdf-viewer-content-header-left-text-primary  primary-font-semibold">
                    Invoice Sample
                  </div>
                  <div className="invoice-pdf-viewer-content-header-left-text-secondary primary-font-regular">
                    PDF Document
                  </div>
                </span>
              </div>
              <div className="invoice-pdf-viewer-content-header-right">
                <ZoButton
                  onClick={openInvoicePdfUpload}
                  label={'Upload New'}
                  startIcon={<img src={SHARED_SVGS.UploadBlueIcon} alt="" />}
                  style={{
                    border: 'none',
                    width: 'max-content',
                    backgroundColor: 'rgba(235, 246, 253, 1)',
                  }}
                  variant="secondary"
                />
              </div>
            </div>
            <div className="invoice-pdf-viewer-content-body">
              <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                <Viewer
                  fileUrl={pdfUrl}
                  plugins={[highlightPluginInstance]}
                  defaultScale={SpecialZoomLevel.PageWidth}
                  renderLoader={() => <div>Loading...</div>}
                />
              </Worker>
            </div>
            <div className="invoice-pdf-viewer-content-footer">
              <div className="invoice-pdf-viewer-content-footer-left primary-font-regular">
                <img src={SHARED_SVGS.ZoomOut} alt="" />
                100%
                <img src={SHARED_SVGS.ZoomIn} alt="" />
              </div>
              <div className="invoice-pdf-viewer-content-footer-right primary-font-regular">
                page 1 of 2
                <img
                  src={SHARED_SVGS.ArrowDownWhite}
                  alt=""
                  style={{ transform: 'rotate(180deg)' }}
                  width={20}
                />
                <img width={20} src={SHARED_SVGS.ArrowDownWhite} alt="" />
              </div>
            </div>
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
                onEditClick={() => handleEditClick(option.label)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
