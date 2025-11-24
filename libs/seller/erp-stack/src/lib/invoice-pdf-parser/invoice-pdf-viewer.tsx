import React from 'react';
import {
  Worker,
  Viewer,
  SpecialZoomLevel,
  RotateDirection,
} from '@react-pdf-viewer/core';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/highlight/lib/styles/index.css';
import '@react-pdf-viewer/zoom/lib/styles/index.css';
import '@react-pdf-viewer/page-navigation/lib/styles/index.css';

import './invoice-pdf-viewer.scss';
import CustomSelect from './components/custom-select';
import { useInvoicePDFViewer } from './hooks/use-invoice-pdf-viewer';
import { SHARED_LOTTIES, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton, ZoToast } from '@zonofi/zo-components';
import { Player } from '@lottiefiles/react-lottie-player';
import { useSearchParams } from 'react-router-dom';

export const InvoicePdfViewer: React.FC<{
  onBack: () => void;
  isPreview: boolean;
  setIsPreview: React.Dispatch<React.SetStateAction<boolean>>;
}> = ({ onBack, isPreview, setIsPreview }) => {
  const {
    highlightPluginInstance,
    pdfUrl,
    pdfDetailsOptions,
    getPdfTemplateAPIResponse,
    updateOptionsAndGetCoordinates,
    handleEditClick,
    openPdfUpload,
    zoomPluginInstance,
    pageNavigationPluginInstance,
    getCoordinatesAPIResponse,
    editModeCategory,
    highlightAreas,
    rotatePluginInstance,
    onSave,
    updatePdfMappingAPIResponse,
    noOfMissingMandatoryFields,
    toastMessage,
    clearAllSelections,
    label,
  } = useInvoicePDFViewer();
  const [_, setSearchParams] = useSearchParams();

  const { ZoomIn, ZoomOut, CurrentScale } = zoomPluginInstance;
  const { GoToPreviousPage, GoToNextPage, CurrentPageLabel, NumberOfPages } =
    pageNavigationPluginInstance;
  const { Rotate } = rotatePluginInstance;
  return (
    <div className="invoice-pdf-viewer">
      <div className="invoice-pdf-viewer-heading">
        <div
          className="invoice-pdf-viewer-heading-left"
          onClick={() => {
            setSearchParams({}, { replace: true });
            onBack();
          }}
        >
          <img src={SHARED_SVGS.LeftArrowIcon} alt="" />
          <div className="invoice-pdf-viewer-heading-left-text">
            <div className="invoice-pdf-viewer-heading-left-text-primary primary-font-semibold">
              Intelligent {label} Processing
            </div>
            <div className="invoice-pdf-viewer-heading-left-text-secondary primary-font-regular">
              <img src={SHARED_SVGS.ZotokAppsLogo} alt="" width={16} />
              ZoSync
            </div>
          </div>
        </div>
        <div className="invoice-pdf-viewer-heading-right">
          {noOfMissingMandatoryFields > 0 && (
            <div className="invoice-pdf-viewer-heading-right-error-message primary-font-regular">
              {noOfMissingMandatoryFields} Mandatory field missing
            </div>
          )}
          <ZoButton
            onClick={() => {
              if (!isPreview) {
                onSave();
              } else {
                setIsPreview(false);
              }
            }}
            startIcon={
              isPreview ? (
                <img src={SHARED_SVGS.EditIconWhite} alt="" />
              ) : undefined
            }
            isLoading={!isPreview && updatePdfMappingAPIResponse?.isLoading}
            label={isPreview ? 'Edit' : 'Save'}
            style={{ maxWidth: '181px' }}
          />
        </div>
      </div>
      {getPdfTemplateAPIResponse?.isFetching ? (
        <div
          className="primary-font-regular"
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
        <div className="invoice-pdf-viewer-content-wrapper">
          <div className="invoice-pdf-viewer-content">
            <div className="invoice-pdf-viewer-content-header">
              <div className="invoice-pdf-viewer-content-header-left">
                <img src={SHARED_SVGS.PdfIcon} alt="" width={40} />
                <span className="invoice-pdf-viewer-content-header-left-text">
                  <div className="invoice-pdf-viewer-content-header-left-text-primary primary-font-semibold">
                    {label} Sample
                  </div>
                  <div className="invoice-pdf-viewer-content-header-left-text-secondary primary-font-regular">
                    PDF Document
                  </div>
                </span>
              </div>
              <div className="invoice-pdf-viewer-content-header-right">
                <ZoButton
                  onClick={openPdfUpload}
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
              {getCoordinatesAPIResponse?.isLoading && (
                <div className="invoice-pdf-viewer-content-body-loading">
                  <Player
                    src={SHARED_LOTTIES.DocumentScannLottie}
                    loop
                    autoplay
                    style={{ width: '150px', height: '150px' }}
                  />
                </div>
              )}
              {!pdfUrl ? (
                <div className="primary-font-regular">Error</div>
              ) : (
                <Worker workerUrl="https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.min.js">
                  <Viewer
                    fileUrl={pdfUrl}
                    plugins={[
                      highlightPluginInstance,
                      zoomPluginInstance,
                      pageNavigationPluginInstance,
                      rotatePluginInstance,
                    ]}
                    defaultScale={SpecialZoomLevel.PageWidth}
                    renderLoader={() => <div>Loading...</div>}
                  />
                </Worker>
              )}
            </div>
            <div className="invoice-pdf-viewer-content-footer">
              <div className="invoice-pdf-viewer-content-footer-left primary-font-regular">
                <Rotate direction={RotateDirection.Backward}>
                  {(props) => (
                    <img
                      src={SHARED_SVGS.RotateAntiClockWhite}
                      alt="Rotate Anti-clockwise"
                      style={{ cursor: 'pointer', marginRight: 8 }}
                      onClick={props.onClick}
                    />
                  )}
                </Rotate>
                <div className="invoice-pdf-viewer-action-vertical-line" />
                <ZoomOut>
                  {(props) => (
                    <img
                      src={SHARED_SVGS.ZoomOut}
                      alt="Zoom Out"
                      style={{ cursor: 'pointer', marginRight: 8 }}
                      onClick={props.onClick}
                    />
                  )}
                </ZoomOut>

                <CurrentScale>
                  {(props) => <span>{Math.round(props.scale * 100)}%</span>}
                </CurrentScale>

                <ZoomIn>
                  {(props) => (
                    <img
                      src={SHARED_SVGS.ZoomIn}
                      alt="Zoom In"
                      style={{ cursor: 'pointer', marginLeft: 8 }}
                      onClick={props.onClick}
                    />
                  )}
                </ZoomIn>
              </div>
              <div className="invoice-pdf-viewer-content-footer-right primary-font-regular">
                Page <CurrentPageLabel /> of <NumberOfPages />
                <GoToPreviousPage>
                  {(props) => (
                    <img
                      src={SHARED_SVGS.ArrowDownWhite}
                      alt="Previous Page"
                      style={{
                        transform: 'rotate(180deg)',
                        cursor: props.isDisabled ? 'not-allowed' : 'pointer',
                        opacity: props.isDisabled ? 0.5 : 1,
                        marginLeft: 10,
                      }}
                      width={20}
                      onClick={props.onClick}
                    />
                  )}
                </GoToPreviousPage>
                <GoToNextPage>
                  {(props) => (
                    <img
                      src={SHARED_SVGS.ArrowDownWhite}
                      alt="Next Page"
                      style={{
                        cursor: props.isDisabled ? 'not-allowed' : 'pointer',
                        opacity: props.isDisabled ? 0.5 : 1,
                        marginLeft: 8,
                      }}
                      width={20}
                      onClick={props.onClick}
                    />
                  )}
                </GoToNextPage>
              </div>
            </div>
          </div>
          <div className="invoice-pdf-viewer-right-panel">
            <div className="invoice-details-heading primary-font-bold">
              <div className="invoice-details-heading-left">
                <img src={SHARED_SVGS.InvoicePDF} alt="" /> {label} Details
              </div>
              {!isPreview && (
                <div className="invoice-details-heading-right">
                  <ZoButton
                    onClick={clearAllSelections}
                    label={'Clear All'}
                    variant="secondaryDanger"
                    style={{ width: 'max-content', border: 'none' }}
                  />
                </div>
              )}
            </div>
            <div className="pdf-right-horizontal-line"></div>
            {!isPreview && (
              <div className="pdf-right-info-section primary-font-regular">
                <img src={SHARED_SVGS.InfoIconBlack} alt="" width={24} />
                Select an expression for each parameter to retrieve the data
                from the PDF.
              </div>
            )}
            {pdfDetailsOptions.map((option, index) => (
              <CustomSelect
                key={index}
                label={option.label}
                required={option.required}
                value={option.selectedOption}
                options={option.options}
                onSelectValue={(val: string, isCustom?: boolean) => {
                  updateOptionsAndGetCoordinates(val, index, isCustom);
                }}
                color={option.color}
                extractedValue={option.extractedValue}
                getCoordinatesAPIResponse={getCoordinatesAPIResponse}
                onEditClick={() => handleEditClick(option.label)}
                editModeCategory={editModeCategory}
                highlightAreas={highlightAreas}
                isPreview={isPreview}
                error={option.error}
              />
            ))}
          </div>
        </div>
      )}
      <ZoToast
        displayToast={toastMessage.message !== null}
        toastMessage={toastMessage.message || ''}
        type={toastMessage.type}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
    </div>
  );
};
