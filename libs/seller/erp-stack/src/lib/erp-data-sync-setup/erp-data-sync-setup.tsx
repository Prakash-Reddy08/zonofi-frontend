import React, { useContext, useState, useEffect, useRef } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { CustomSvg, SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import { useERPDataSyncSetup } from './hooks/use-erp-data-sync-setup';
import { isEmpty, startCase } from 'lodash';
import { SVGS } from '@zonofi/seller-components';
import { ERPDataSyncMasterSelector } from './components/erp-data-sync-master-selector';
import './erp-data-sync-setup.scss';

interface ERPDataSyncSetupProps {
  goToList: () => any;
}

export const ERPDataSyncSetup: React.FC<ERPDataSyncSetupProps> = ({
  goToList,
}) => {
  const { theme } = useContext(ThemeContext);

  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const popupRef = useRef<HTMLDivElement>(null);

  const {
    erps,
    selectedErp,
    selectedType,
    setSelectedErp,
    setSelectedType,
    isFileUploaded,
    uploadedFile,
    openFileSelector,
    fileError,
    fileSize,
    onFileUpload,
    cancelUpload,
    uploadFileResponse,
    showMasterList,
    setShowMasterList,
    onSelectAnyMaster,
    masters,
    uploadedFiles,
    removeSelectedFile,
    fileErrors,
  } = useERPDataSyncSetup(goToList);

  useEffect(() => {
    if (!selectedErp) {
      setSelectedErp('other');
    }
  }, [selectedErp]);

  const handleDownloadClick = (templateName: string) => {
    setSelectedTemplate(templateName);
    setShowDownloadPopup(true);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        setShowDownloadPopup(false);
        setSelectedTemplate(null);
      }
    };

    if (showDownloadPopup) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDownloadPopup]);

  const downloadTemplates = [
    {
      name: 'Customer Master',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Customer_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Customer_Master.xlsx',
    },
    {
      name: 'Product Master',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Product_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Product_Master.xlsx',
    },
    {
      name: 'Invoice Master',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Invoice_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Invoice_Master.xlsx',
    },
    {
      name: 'Ledger Master',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Ledger_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Ledger_Master.xlsx',
    },
    {
      name: 'Price List Master',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/PriceList_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/PriceList_Master.xlsx',
    },
    {
      name: 'Cart Upload Regular',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Order_Master_RegularCart.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Order_Master_RegularCart.xlsx',
    },
    {
      name: 'Universal Order Upload',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Order_Inbound_Master_Universal_Format.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Order_Inbound_Master_Universal_Format.xlsx',
    },
  ];

  const downloadTemplatesRight = [
    {
      name: 'CFA Master',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/CFA_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/CFA_Master.xlsx',
    },
    {
      name: 'Division Master',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Division_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Division_Master.xlsx',
    },
    {
      name: 'Customer Beat Plan',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Customer_Beat_Plan_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Customer_Beat_Plan_Master.xlsx',
    },
    {
      name: 'Route Beat Plan',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Routes_Beat%20Plan_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Routes_Beat%20Plan_Master.xlsx',
    },
    {
      name: 'Trial Balance',
      csv: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Trial%20balance_Master.csv',
      xlsx: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/masters-data/Trial%20balance_Master.xlsx',
    },
  ];

  return (
    <div className="erp-data-sync-setup newDataSync">
      <div className="erp-data-sync-setup-title-section">
        <img
          alt="back-btn"
          src={SVGS.BackArrowLT}
          height={14}
          width={14}
          onClick={goToList}
        />
        <div className="erp-data-sync-setup-title-section-span">
          <span className="primary-font-semibold">New Data Sync</span>
        </div>
      </div>
      <div className="erp-data-sync-body" style={{ flex: 0 }}>
        <div className="erp-data-sync-body-top-sec">
          <div className="erp-data-sync-body-head-sec">
            <span className="primary-font-semibold">
              What ERP software are you currently using?
            </span>
            <span className="erp-setup-sub-heading primary-font-regular">
              Select the ERP software you use and choose the sync type. This
              helps you keep your data synced with your ERP and the platform.
            </span>
          </div>
          <div className="erp-data-sync-erp-list">
            {erps?.map((erp) => {
              const isSelected = selectedErp === erp?.id;
              return (
                <div
                  key={erp.id}
                  className={`erp-data-sync-erp-box`}
                  onClick={() => !erp?.disable && setSelectedErp(erp?.id)}
                >
                  <img
                    src={erp?.icon}
                    className={`erp-data-sync-erp-img ${
                      erp?.disable && ' erp-data-sync-disabled'
                    } ${isSelected && ' erp-data-sync-active-erp'}`}
                  />
                  {isSelected && (
                    <img
                      src={Z_SVGS.AcceptTick}
                      className="erp-data-sync-selected-tick"
                    />
                  )}
                </div>
              );
            })}
          </div>
          {selectedErp && selectedErp !== 'other' && (
            <>
              {/* <div className="erp-data-sync-divider" /> */}
              <div className="erp-data-sync-type">
                <span className="primary-font-semibold">
                  Select the sync type
                </span>
                <div className="erp-data-sync-types">
                  <div
                    className={`erp-data-sync-type-box erp-data-sync-type-box-upload ${
                      selectedType === 'upload' && 'erp-data-sync-type-active'
                    }`}
                    onClick={() => setSelectedType('upload')}
                  >
                    <img src={Z_SVGS.UploadBlue} />
                    <div className="erp-data-type-box-text">
                      <span className="primary-font-semibold">Upload file</span>
                      <span
                        className="primary-font-regular"
                        style={{ fontStyle: 'italic' }}
                      >
                        Upload {selectedErp === 'tally' ? 'XML' : 'CSV'} file to
                        process it.
                      </span>
                    </div>
                    {selectedType === 'upload' && (
                      <img
                        src={Z_SVGS.AcceptTick}
                        className="erp-data-sync-selected-tick"
                      />
                    )}
                  </div>
                  <div
                    className={`erp-data-sync-type-box ${
                      selectedType === 'setup' && 'erp-data-sync-type-active'
                    }`}
                    onClick={() => false && setSelectedType('setup')}
                  >
                    <img
                      src={Z_SVGS.SettingsBlue}
                      className="erp-data-sync-disabled"
                    />
                    <div className="erp-data-type-box-text">
                      <span className="primary-font-semibold">
                        Setup integration{' '}
                        <span className="erp-data-coming-soon">
                          COMING SOON
                        </span>
                      </span>
                      <span style={theme.fontConfig.regular}>
                        Download plugin to install in your ERP.
                      </span>
                    </div>
                    {selectedType === 'setup' && (
                      <img
                        src={Z_SVGS.AcceptTick}
                        className="erp-data-sync-selected-tick"
                      />
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
          {selectedType === 'upload' && selectedErp !== 'other' && (
            <div className="erp-data-sync-upload-container">
              <div className="erp-data-sync-upload">
                <span style={theme.fontConfig.semiBold}>Upload file</span>
                <div className="divider" />
                <div className="erp-data-sync-upload-box-container">
                  <div
                    className="erp-data-sync-upload-box"
                    onClick={
                      !isEmpty(fileError) ? () => {} : () => openFileSelector()
                    }
                  >
                    {isFileUploaded ? (
                      <>
                        <span
                          style={theme.fontConfig.semiBold}
                          className="erp-data-sync-upload-box-title"
                        >
                          {uploadedFile?.name}
                        </span>
                        <div
                          style={theme.fontConfig.italic}
                          className="erp-data-sync-upload-box-subtitle"
                        >
                          <span>{`${fileSize.size} ${fileSize.unit} - `}</span>
                          <span
                            style={{
                              color: !isEmpty(fileError)
                                ? theme.status.danger
                                : theme.status.success,
                            }}
                          >
                            {!isEmpty(fileError) ? fileError : `Uploaded`}
                          </span>
                        </div>
                        <span
                          style={{
                            ...theme.fontConfig.semiBold,
                            color: colors.persianRed.color,
                            fontSize: 13,
                          }}
                          onClick={cancelUpload}
                        >
                          Cancel Upload
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="erp-data-sync-upload-box-title">
                          <img src={SHARED_SVGS.UploadFileIcon} />
                          <span style={theme.fontConfig.semiBold}>
                            Upload file
                          </span>
                        </div>
                        <span
                          style={theme.fontConfig.italic}
                          className="erp-data-sync-upload-box-subtitle"
                        >
                          {selectedErp === 'tally' ? 'XML' : 'CSV'} file is
                          supported.
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          {selectedErp && selectedErp === 'other' && (
            <>
              {/* <div className="erp-data-sync-divider" /> */}
              <div className="erp-data-sync-type">
                <span style={theme.fontConfig.semiBold}>Upload File</span>
                <div className="erp-data-sync-types">
                  {Object.keys(uploadedFiles)?.length !== 0 && (
                    <div className="erp-data-selected-files-list">
                      {Object.keys(uploadedFiles)?.map((i, index) => {
                        console.log('uploadedFiles[i]: ', uploadedFiles[i]);
                        return (
                          <div className="erp-data-selected-file">
                            <div className="erp-data-selected-file-info-container">
                              <img src={Z_SVGS.XLSFile} />
                              <div className="erp-data-selected-file-info">
                                <span
                                  style={theme.fontConfig.semiBold}
                                  className="erp-data-selected-file-name"
                                >
                                  {uploadedFiles[i]?.name}
                                </span>
                                <div className="erp-data-selected-file-extra-info">
                                  <span
                                    style={theme.fontConfig.italic}
                                    className="erp-data-selected-file-master"
                                  >
                                    {startCase(i)} Master
                                  </span>
                                  {!isEmpty(fileErrors[i]) && (
                                    <>
                                      <div className="dot" />
                                      <span
                                        className="erp-data-selected-file-error"
                                        style={theme.fontConfig.italic}
                                      >
                                        {fileErrors[i]}
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </div>
                            <CustomSvg
                              svg={Z_SVGS.DeleteIconComponent}
                              colors={{
                                fill: '#000',
                              }}
                              onClick={() => {
                                removeSelectedFile(i);
                              }}
                              className="erp-data-selected-file-delete-icon"
                            />
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {masters?.filter((i) => !uploadedFiles?.[i?.id])?.length !==
                    0 && (
                    <ERPDataSyncMasterSelector
                      selectedType={selectedType}
                      onSelectAnyMaster={onSelectAnyMaster}
                      masters={masters}
                      setShowMasterList={setShowMasterList}
                      showMasterList={showMasterList}
                      uploadedFiles={uploadedFiles}
                    />
                  )}
                </div>
              </div>
            </>
          )}
          {(isFileUploaded || Object.keys(uploadedFiles)?.length !== 0) &&
            isEmpty(fileError) &&
            isEmpty(fileErrors) && (
              <div className="erp-data-sync-footer">
                <div
                  className="erp-data-sync-footer-btn"
                  style={theme.fontConfig.semiBold}
                  onClick={
                    uploadFileResponse?.isLoading ? () => {} : onFileUpload
                  }
                >
                  {uploadFileResponse?.isLoading
                    ? 'Please wait...'
                    : `Continue`}
                </div>
              </div>
            )}
        </div>
      </div>
      {selectedErp === 'other' && (
        <div className="erp-data-sync-body sampleTemplate" style={{ flex: 1 }}>
          <div className="erp-data-sync-body-top-sec">
            <div className="erp-data-sync-body-head-sec">
              <span className="primary-font-semibold">
                Download Sample Templates
              </span>
              <span className="erp-setup-sub-heading primary-font-regular">
                Download sample templates with predefined columns and sample
                data to format and upload your business data correctly.
              </span>
            </div>
            <div className="downloadSampleTemplate primary-font-regular">
              <div className="download-template-list">
                <div className="download-template-header">
                  <span className="left primary-font-semibold">
                    Template file name
                  </span>
                  <span className="devideLine">|</span>
                  <span className="right primary-font-semibold">Action</span>
                </div>

                {downloadTemplates.map((item, index) => (
                  <div key={index} className="download-template-row">
                    <span className="template-file-name">{item.name}</span>
                    <div className="template-download-container">
                      <span
                        className={`template-download-link primary-font-semibold ${
                          selectedTemplate === item.name && showDownloadPopup
                            ? 'active-download'
                            : ''
                        }`}
                        onClick={() => handleDownloadClick(item.name)}
                      >
                        Download
                      </span>

                      {selectedTemplate === item.name && (
                        <div
                          className="download-popup-backdrop"
                          onClick={() => setShowDownloadPopup(false)}
                        >
                          <div
                            className="download-popup"
                            ref={popupRef}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="popup-options">
                              <button
                                className="popup-btn"
                                onClick={() => {
                                  const link = document.createElement('a');
                                  link.href = item.csv;
                                  link.download = `${item.name}.csv`;
                                  document.body.appendChild(link);
                                  link.click();
                                  document.body.removeChild(link);
                                  setShowDownloadPopup(false);
                                }}
                              >
                                Download CSV File
                              </button>
                              <button
                                className="popup-btn"
                                onClick={() => {
                                  const link = document.createElement('a');
                                  link.href = item.xlsx;
                                  link.download = `${item.name}.xlsx`;
                                  document.body.appendChild(link);
                                  link.click();
                                  document.body.removeChild(link);
                                  setShowDownloadPopup(false);
                                }}
                              >
                                Download XLSX File
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="download-template-list">
                <div className="download-template-header">
                  <span className="left primary-font-semibold">
                    Template file name
                  </span>
                  <span className="devideLine">|</span>
                  <span className="right primary-font-semibold">Action</span>
                </div>

                {downloadTemplatesRight.map((item, index) => (
                  <div key={index} className="download-template-row">
                    <span className="template-file-name">{item.name}</span>
                    <div className="template-download-container">
                      <span
                        className={`template-download-link primary-font-semibold ${
                          selectedTemplate === item.name && showDownloadPopup
                            ? 'active-download'
                            : ''
                        }`}
                        onClick={() => handleDownloadClick(item.name)}
                      >
                        Download
                      </span>

                      {selectedTemplate === item.name && (
                        <div
                          className="download-popup-backdrop"
                          onClick={() => setShowDownloadPopup(false)}
                        >
                          <div
                            className="download-popup"
                            ref={popupRef}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <div className="popup-options">
                              <button
                                className="popup-btn"
                                onClick={() => {
                                  const link = document.createElement('a');
                                  link.href = item.csv;
                                  link.download = `${item.name}.csv`;
                                  document.body.appendChild(link);
                                  link.click();
                                  document.body.removeChild(link);
                                  setShowDownloadPopup(false);
                                }}
                              >
                                Download CSV File
                              </button>
                              <button
                                className="popup-btn"
                                onClick={() => {
                                  const link = document.createElement('a');
                                  link.href = item.xlsx;
                                  link.download = `${item.name}.xlsx`;
                                  document.body.appendChild(link);
                                  link.click();
                                  document.body.removeChild(link);
                                  setShowDownloadPopup(false);
                                }}
                              >
                                Download XLSX File
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
