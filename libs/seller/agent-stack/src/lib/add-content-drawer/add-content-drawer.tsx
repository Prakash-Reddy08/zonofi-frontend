import React, { useEffect } from 'react';
import './add-content-drawer.scss';
import { Drawer } from '@mui/material';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { useAddContentDrawer } from './use-add-content-drawer';
import { isEmpty } from 'lodash';

interface AddContentDrawerProps {
  isOpenDrawer: boolean;
  onCloseDrawer: () => void;
  setShowSuccessTooltip: (val: boolean) => void;
  handleAddContent: () => void;
}

export const AddContentDrawer: React.FC<AddContentDrawerProps> = ({
  isOpenDrawer,
  onCloseDrawer,
  setShowSuccessTooltip,
  handleAddContent,
}) => {
  const {
    isDragOver,
    setIsDragOver,
    uploadedFiles,
    setUploadedFiles,
    openFileSelector,
    handleDrop,
    hadnleUploadFiles,
    getOverallProgress,
    getUploadStatusSummary,
    isUploading,
    uploadProgress,
    errorMsg,
    setErrorMsg,
    getFileKey,
  } = useAddContentDrawer(
    onCloseDrawer,
    setShowSuccessTooltip,
    handleAddContent
  );

  useEffect(() => {
    console.log('isUploading: ', isUploading);
  }, [isUploading]);

  return (
    <Drawer
      open={isOpenDrawer}
      onClose={onCloseDrawer}
      anchor="right"
      PaperProps={{
        sx: {
          width: '35%',
          height: '100vh',
          overflowX: 'hidden',
          zIndex: 999999,
          backgroundColor: '#ecf0f5',
        },
      }}
    >
      <div className="add-content-drawer">
        <div className="add-content-drawer-header">
          <span className="add-content-drawer-header-title primary-font-semibold">
            Add New Content
          </span>
          <CustomSvg
            svg={SHARED_SVGS.CloseIconNewComp}
            colors={{
              fill: '#000',
            }}
            className="add-content-drawer-header-close-icon"
            onClick={() => onCloseDrawer()}
          />{' '}
        </div>
        <div className="add-content-drawer-content-wrapper">
          <div className="add-content-drawer-content">
            <div className="add-content-drawer-content-drop-area-container">
              <div className="add-content-drawer-content-drop-area-container-header">
                <span className="add-content-drawer-content-drop-area-container-header-title primary-font-semibold">
                  Upload
                </span>
                <span className="add-content-drawer-content-drop-area-container-header-sub-text primary-font-regular">
                  You can upload multiple files
                </span>
              </div>
              <div
                className={`add-content-drawer-content-drop-area ${
                  isDragOver ? 'agent-file-drag-over' : ''
                } ${!isEmpty(errorMsg) ? 'error-msg-handler' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
              >
                <div className="add-content-drawer-content-drop-area-content">
                  {!isEmpty(errorMsg) ? (
                    <span className="add-content-drawer-content-drop-area-content-error primary-font-regular">
                      <span>{errorMsg}</span>
                      <img
                        src={SHARED_SVGS.CloseIconNew}
                        onClick={() => setErrorMsg('')}
                        className="add-content-drawer-content-drop-area-content-error-close"
                      />
                    </span>
                  ) : (
                    <>
                      <img
                        src={SHARED_SVGS.UploadFileBlack}
                        alt=""
                        width={24}
                        height={24}
                      />
                      <div className="add-content-drawer-content-drop-area-content-text">
                        <span className="add-content-drawer-content-drop-area-content-text-title primary-font-regular">
                          Drop file here or{' '}
                          <span
                            className="add-content-drawer-content-drop-area-content-text-browse primary-font-semibold"
                            onClick={openFileSelector}
                          >
                            Browse
                          </span>
                        </span>
                        <span className="add-content-drawer-content-drop-area-content-text-file-info primary-font-regular">
                          xls, xlsx, csv, txt & pdf file of maximum 5mb
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>

            {uploadedFiles && uploadedFiles?.length > 0 && (
              <div className="add-content-drawer-content-file-list">
                <div className="add-content-drawer-content-file-list-container-header">
                  <span className="add-content-drawer-content-file-list-container-header-title primary-font-semibold">
                    Uploaded Files({uploadedFiles?.length})
                  </span>
                </div>
                <div className="add-content-drawer-content-uploaded-content">
                  {uploadedFiles?.map((uploadedFile, index) => {
                    console.log(
                      `uploadProgess-${1}`,
                      uploadProgress?.[getFileKey(uploadedFile, index)]
                    );
                    return (
                      <div
                        className="add-content-drawer-content-uploaded-content-file-container"
                        key={`${uploadedFile?.name}-${index}`}
                      >
                        <div className="add-content-drawer-content-uploaded-content-file-icon">
                          <img
                            src={SHARED_SVGS.CSVIcon}
                            alt=""
                            width={24}
                            height={24}
                          />
                        </div>
                        <div className="add-content-drawer-content-uploaded-content-file-info">
                          <div className="add-content-drawer-content-uploaded-content-file-info-title primary-font-regular">
                            {uploadedFile?.name || 'Unknown File Name'}
                          </div>
                          <div
                            className="add-content-drawer-content-uploaded-content-file-info-upload-progress"
                            style={{
                              width: `${
                                uploadProgress?.[
                                  getFileKey(uploadedFile, index)
                                ]?.percentage
                              }%`,
                            }}
                          />
                        </div>
                        <div className="add-content-drawer-content-uploaded-content-remove">
                          <img
                            src={SHARED_SVGS.CloseRedIconRounded}
                            width={20}
                            height={20}
                            onClick={() =>
                              setUploadedFiles((prev) => {
                                return prev?.filter(
                                  (file) => file?.name !== uploadedFile?.name
                                );
                              })
                            }
                            alt=""
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="add-content-drawer-footer">
          <ZoButton
            label={'Cancel'}
            onClick={() => onCloseDrawer()}
            className="add-content-drawer-footer-cancel"
            disabled={isUploading}
            variant="secondary"
          />
          <ZoButton
            label={'Save'}
            onClick={hadnleUploadFiles}
            isLoading={isUploading}
            className="add-content-drawer-footer-save disabled"
            disabled={!uploadedFiles}
            variant="primary"
          />
        </div>
      </div>
    </Drawer>
  );
};
