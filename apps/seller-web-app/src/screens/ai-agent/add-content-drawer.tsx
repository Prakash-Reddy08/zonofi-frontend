import React, { useEffect, useState } from 'react';
import './add-content-drawer.scss';
import { Drawer } from '@mui/material';
import { CustomSvg, getDocumentAsync, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';

interface AddContentDrawerProps {
  isOpenDrawer: boolean;
  onCloseDrawer: () => void;
}

export const AddContentDrawer: React.FC<AddContentDrawerProps> = ({
  isOpenDrawer,
  onCloseDrawer,
}) => {
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const allowedExtensions = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'text/csv',
  ];

  const [isDragOver, setIsDragOver] = useState(false);

  const [uploadedFiles, setUploadedFiles] = useState<File[]>();

  const openFileSelector = () => {
    getDocumentAsync({
      type: allowedExtensions.join(','),
      multiple: true,
      maxFileSize: MAX_FILE_SIZE,
    })
      .then(handleFileResult)
      .catch(console.log);
  };

  const handleFileResult = (result: any) => {
    let files = [];
    for (const uploadedContent of result.output) {
      const file = uploadedContent?.file;

      if (!file) return;

      if (file.size > MAX_FILE_SIZE) {
        showErrorToast(`File exceeds the maximum size of 5MB`);
        return;
      }

      if (!allowedExtensions.includes(file.type)) {
        showErrorToast(`Invalid file type uploaded`);
        return;
      }

      files.push(file);
    }

    setUploadedFiles(files);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    handleFileResult({ output: [{ file }] });
  };

  const showErrorToast = (msg: string) => {
    dispatch(
      showToast({
        canDisplay: true,
        message: msg,
        responseStatus: 'Upload failed!',
        type: ErrorVariants.DANGER,
      })
    );
  };

  const hadnleUploadFiles = () => {
    if (!uploadedFiles) return;
    onCloseDrawer();
  };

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
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
              >
                <div className="add-content-drawer-content-drop-area-content">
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
                      CSV File of maximum 5MB Size
                    </span>
                  </div>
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
                  {uploadedFiles?.map((uploadedFile) => (
                    <div className="add-content-drawer-content-uploaded-content-file-container">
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
                        <div className="add-content-drawer-content-uploaded-content-file-upload-progress"></div>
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
                  ))}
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
            disabled={false}
            variant="secondary"
          />
          <ZoButton
            label={'Save'}
            onClick={hadnleUploadFiles}
            className="add-content-drawer-footer-save"
            disabled={false}
            variant="primary"
          />
        </div>
      </div>
    </Drawer>
  );
};
