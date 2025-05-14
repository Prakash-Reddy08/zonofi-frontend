import React, { useState } from 'react';
import { ZoButton } from '@zonofi/zo-components';
import { getDocumentAsync, SHARED_SVGS } from '@zonofi/shared';
import './upload-with-zosync-download.scss';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';

interface DropdownOption {
  label: string;
  value: string;
}

interface UploadOptionConfig {
  title: string;
  description: string;
  icon?: string;
  acceptedFileTypes: string[];
  showDropdown?: boolean;
  dropdownOptions?: DropdownOption[];
  hint: string;
}

interface UploadWithZosyncDownloadProps {
  header?: string;
  uploadConfig: UploadOptionConfig;
  onFileUpload: (file: File, selectedOption?: string) => void;
  onDropdownChange?: (value: string) => void;
  onZoSyncDownload: () => void;
  isUploadLoading?: boolean;
  zoSyncVersion?: string;
}
export const UploadWithZosyncDownload: React.FC<
  UploadWithZosyncDownloadProps
> = ({
  header,
  uploadConfig,
  onFileUpload,
  onDropdownChange,
  onZoSyncDownload,
  isUploadLoading = false,
  zoSyncVersion = 'v1.20',
}) => {
  const [uploadedFile, setUploadedFile] = useState<File | undefined>(undefined);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [selectedDropdownOption, setSelectedDropdownOption] = useState<string>(
    uploadConfig.showDropdown &&
      uploadConfig.dropdownOptions &&
      uploadConfig.dropdownOptions.length > 0
      ? uploadConfig.dropdownOptions[0].value
      : ''
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const openFileSelector = () => {
    getDocumentAsync({
      type: uploadConfig.acceptedFileTypes.join(','),
      multiple: false,
    })
      .then(handleFileResult)
      .catch(console.log);
  };
  const handleFileResult = (result: any) => {
    const file = result?.output?.[0]?.file;

    if (!file) return;

    if (!uploadConfig.acceptedFileTypes.includes(file.type)) {
      showErrorToast(`Invalid file type uploaded`);
      return;
    }

    setUploadedFile(file);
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
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    handleFileResult({ output: [{ file }] });
  };
  const handleDropdownSelect = (value: string) => {
    setSelectedDropdownOption(value);
    setIsDropdownOpen(false);
    if (onDropdownChange) {
      onDropdownChange(value);
    }
  };

  const handleUploadClick = () => {
    if (onFileUpload && uploadedFile) {
      onFileUpload(uploadedFile, selectedDropdownOption);
    }
  };
  return (
    <div className="integration-setup-wrapper">
      <div className="integration-setup-wrapper-header primary-font-semibold">
        {header}
      </div>
      <div className="integration-setup-wrapper-actions">
        <div className="integration-setup-wrapper-actions-upload-file">
          <div className="upload-option">
            <div className="upload-option-content">
              <div className="upload-option-content-header">
                <div className="upload-option-content-header-icon">
                  <img src={SHARED_SVGS.UploadIconFillBlue} alt="" />
                </div>
                <div className="upload-option-content-header-text">
                  <div className="upload-option-title primary-font-semibold">
                    {uploadConfig.title}
                  </div>
                  <div className="upload-option-description primary-font-regular">
                    {uploadConfig.description}
                  </div>
                </div>
              </div>

              {uploadConfig.showDropdown && uploadConfig.dropdownOptions && (
                <div className="upload-option-dropdown">
                  <div
                    className="dropdown-selector"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  >
                    <span>
                      {uploadConfig.dropdownOptions.find(
                        (opt) => opt.value === selectedDropdownOption
                      )?.label || 'Select an option'}
                    </span>
                    <img
                      src={SHARED_SVGS.ArrowDown}
                      alt="dropdown"
                      className={isDropdownOpen ? 'rotated' : ''}
                    />
                  </div>
                  {isDropdownOpen && (
                    <div className="dropdown-options">
                      {uploadConfig.dropdownOptions.map((option) => (
                        <div
                          key={option.value}
                          className="dropdown-option"
                          onClick={() => handleDropdownSelect(option.value)}
                        >
                          {option.label}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div
                className={`upload-option-dropzone ${
                  isDragOver ? 'drag-over' : ''
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={handleDrop}
              >
                {!uploadedFile && (
                  <div className="upload-option-dropzone-content">
                    <img src={SHARED_SVGS.UploadFileBlack} alt="" />
                    <div className="upload-option-dropzone-text">
                      <div className="upload-option-dropzone-text primary-font-regular">
                        Drop file here or{' '}
                        <span
                          className="browse-link"
                          onClick={() => {
                            if (uploadConfig.dropdownOptions) {
                              setIsDropdownOpen(true);
                            } else {
                              openFileSelector();
                            }
                          }}
                        >
                          Browse
                        </span>
                      </div>
                      <div className="upload-option-dropzone-hint primary-font-regular">
                        {uploadConfig.hint}
                      </div>
                    </div>
                  </div>
                )}
                {uploadedFile && (
                  <div className="integration-uploaded-file-container">
                    <div className="file-name primary-font-regular">
                      {uploadedFile?.name || 'Unknown File Name'}
                    </div>
                    <div className="file-actions">
                      <img
                        src={SHARED_SVGS.CloseRed}
                        onClick={() => setUploadedFile(undefined)}
                        alt=""
                      />
                      <img
                        src={SHARED_SVGS.RefreshIcon}
                        alt=""
                        onClick={openFileSelector}
                      />
                    </div>
                  </div>
                )}
                {uploadConfig?.dropdownOptions && isDropdownOpen && (
                  <div className="dropdown-options">
                    {uploadConfig?.dropdownOptions?.map((option) => (
                      <div
                        key={option.value}
                        className="dropdown-option"
                        onClick={() => handleDropdownSelect(option.value)}
                      >
                        {option.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <ZoButton
                onClick={handleUploadClick}
                label={'Upload'}
                variant="primary"
                className="integration-app-upload-btn"
                disabled={!uploadedFile || isUploadLoading}
                isLoading={isUploadLoading}
              />
            </div>
          </div>
        </div>
        <div className="integration-setup-wrapper-actions-download-exe">
          <div className="download-option">
            <div className="download-option-content-header">
              <div className="upload-option-content-header-icon">
                <img src={SHARED_SVGS.ZotokCircle} />
              </div>
              <div className="download-option-content-header-text">
                <div className="download-option-title primary-font-semibold">
                  ZoSync.exe
                </div>
                <div className="download-option-version primary-font-regular">
                  {zoSyncVersion}
                </div>
              </div>
            </div>
            <div className="download-option-description">
              <div className="download-option-description primary-font-regular">
                Supported for Windows 10 & above. Download the Windows app.
                Install and run it. Follow the on-screen instructions to connect
                with Tally.
              </div>
            </div>
            <ZoButton
              className="zosync-download-button primary-font-semibold"
              label={'Install'}
              onClick={onZoSyncDownload}
              startIcon={<img src={SHARED_SVGS.DownloadWhiteIcon} />}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
