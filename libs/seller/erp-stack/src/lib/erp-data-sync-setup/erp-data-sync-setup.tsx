import React, { useContext } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { CustomSvg, SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';
import { useERPDataSyncSetup } from './hooks/use-erp-data-sync-setup';
import { isEmpty, startCase } from 'lodash';
import { SVGS } from '@zonofi/seller-components';

interface ERPDataSyncSetupProps {
  goToList: () => any;
}

export const ERPDataSyncSetup: React.FC<ERPDataSyncSetupProps> = ({
  goToList,
}) => {
  const { theme } = useContext(ThemeContext);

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

  return (
    <div className="erp-data-sync-setup">
      <div className="erp-data-sync-setup-title-section">
        <img
          alt="back-btn"
          src={SVGS.BackArrowLT}
          height={14}
          width={14}
          onClick={goToList}
        />
        <div className="erp-data-sync-setup-title-section-span">
          <span style={{ ...theme.fontConfig.semiBold }}>ERP Data Sync</span>
          <span
            className="erp-setup-sub-heading"
            style={{ ...theme.fontConfig.regular }}
          >
            Select the ERP software you use and choose the sync type. This helps
            you keep your data synced with your ERP and the platform.
          </span>
        </div>
      </div>
      <div className="erp-data-sync-body">
        <span style={theme.fontConfig.semiBold}>
          What ERP software are you currently using?
        </span>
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
            <div className="erp-data-sync-divider" />
            <div className="erp-data-sync-type">
              <span style={theme.fontConfig.semiBold}>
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
                    <span style={theme.fontConfig.semiBold}>Upload file</span>
                    <span style={theme.fontConfig.regular}>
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
                    <span style={theme.fontConfig.semiBold}>
                      Setup integration{' '}
                      <span className="erp-data-coming-soon">COMING SOON</span>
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
                    !isEmpty(fileError) ? null : () => openFileSelector()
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
            <div className="erp-data-sync-divider" />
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
                  <div className="erp-data-sync-type-box-container">
                    <div
                      className={`erp-data-sync-type-box erp-data-sync-type-box-upload`}
                      onClick={() => {
                        setShowMasterList(!showMasterList);
                      }}
                    >
                      <img src={Z_SVGS.UploadBlue} />
                      <div className="erp-data-type-box-text">
                        <span style={theme.fontConfig.semiBold}>
                          Upload file
                        </span>
                        <span style={theme.fontConfig.regular}>
                          csv, xls or xlxs
                        </span>
                      </div>
                      {selectedType === 'upload' && (
                        <img
                          src={Z_SVGS.AcceptTick}
                          className="erp-data-sync-selected-tick"
                        />
                      )}
                    </div>
                    {showMasterList && masters && (
                      <div
                        className="erp-data-sync-master-list"
                        style={theme.fontConfig.regular}
                      >
                        {masters
                          ?.filter((i) => !uploadedFiles?.[i?.id])
                          ?.map((i) => {
                            return (
                              <span onClick={() => i?.onClick()} key={i?.id}>
                                {i?.title}
                              </span>
                            );
                          })}
                      </div>
                    )}
                  </div>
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
                {uploadFileResponse?.isLoading ? 'Please wait...' : `Continue`}
              </div>
            </div>
          )}
      </div>
    </div>
  );
};
