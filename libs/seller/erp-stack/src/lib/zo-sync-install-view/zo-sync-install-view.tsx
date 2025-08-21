import React, { useEffect, useState } from 'react';
import './zo-sync-install-view.scss';
import { ZoButton } from '@zonofi/zo-components';
import {
  SHARED_PNGS,
  SHARED_SVGS,
  getDocumentAsync,
  useOuterClick,
} from '@zonofi/shared';
import {
  MasterEnum,
  useLazyGetSFTPCredentialsQuery,
} from '@zonofi/seller-rtk-store';
const dropdownOptions = [
  {
    value: MasterEnum.CUSTOMER_MASTER,
    label: 'Customer Master',
  },
  {
    value: MasterEnum.PRODUCT_MASTER,
    label: 'Product Master',
  },
  {
    value: MasterEnum.LEDGER_DETAILS,
    label: 'Ledger',
  },
  {
    value: MasterEnum.ORDER_INBOUND,
    label: 'Order',
  },
  {
    value: MasterEnum.INVOICE_INBOUND,
    label: 'Invoice',
  },
];
const acceptedFileTypes = [
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
  'text/csv',
];

interface ZoSyncInstallViewProps {
  onFileUpload: (file: File, selectedOption?: MasterEnum) => void;
  onZoSyncDownload: () => void;
  isInvoiceUploaded?: boolean;
  onClickInvoiceUpload: () => void;
  onClickGenerateSftpCredentials: () => void;
  getSFTPCredentialsAPIResponse?: ReturnType<
    typeof useLazyGetSFTPCredentialsQuery
  >[1];
}
export const ZoSyncInstallView: React.FC<ZoSyncInstallViewProps> = ({
  onFileUpload,
  onZoSyncDownload,
  isInvoiceUploaded,
  onClickInvoiceUpload,
  onClickGenerateSftpCredentials,
  getSFTPCredentialsAPIResponse,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isInvalidFile, setIsInvalidFile] = useState<boolean>(false);
  const openFileSelector = (value: MasterEnum) => {
    getDocumentAsync({
      type: acceptedFileTypes.join(','),
      multiple: false,
    })
      .then((result) => handleFileResult(result, value))
      .catch(console.log);
  };
  const handleFileResult = (result: any, value: MasterEnum) => {
    const file = result?.output?.[0]?.file;

    if (!file) return;

    if (!acceptedFileTypes.includes(file.type)) {
      setIsInvalidFile(true);
      return;
    }

    onFileUpload(file, value);
    setIsDropdownOpen(false);
  };
  const handleDropdownSelect = (value: MasterEnum) => {
    setIsDropdownOpen(false);
    openFileSelector(value);
  };
  const uploadStructuredColumMappingRef = useOuterClick((event) => {
    if (
      (event.target as Element).closest(
        '.zo-sync-install-view-card-button-with-dropdown',
      )
    )
      return;
    setIsDropdownOpen(false);
  });
  useEffect(() => {
    let timeout: any;
    if (isInvalidFile) {
      timeout = setTimeout(() => {
        setIsInvalidFile(false);
      }, 3000);
    }
    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [isInvalidFile]);
  return (
    <div className="zo-sync-install-view">
      <div className="zo-sync-install-view-upload-section">
        <div className="zo-sync-install-view-upload-section-heading primary-font-semibold">
          File Uploads
        </div>
        <div className="zo-sync-install-view-card">
          <img src={SHARED_SVGS.UploadIconFillBlue} width={40} alt="" />
          <div className="zo-sync-install-view-card-content">
            <div className="zo-sync-install-view-card-content-heading primary-font-semibold">
              Structured Column Mapping
            </div>
            <div className="zo-sync-install-view-card-content-description primary-font-regular">
              Upload your master files in CSV, TVS, XLS or XLSX and map columns
              to system fields for accurate import. Best for masters and records
              like customers, products, invoices, ledgers, price lists, and
              orders.
            </div>
            {isInvalidFile && (
              <div className="invalid-file-message primary-font-regular">
                <img src={SHARED_SVGS.ConnectError} width={16} alt="" />
                File not supported. Upload only CSV, TVS, XLS or XLSX
              </div>
            )}
          </div>
          <div
            className="zo-sync-install-view-card-button-with-dropdown"
            ref={uploadStructuredColumMappingRef}
          >
            <ZoButton
              onClick={() => {
                setIsDropdownOpen((prev) => !prev);
              }}
              label={'Upload'}
              startIcon={<img src={SHARED_SVGS.UploadWhiteIcon} alt="" />}
              style={{ width: '120px' }}
            />
            {isDropdownOpen && (
              <div className="zo-sync-install-view-card-button-with-dropdown-options">
                {dropdownOptions?.map((option) => (
                  <div
                    key={option.value}
                    className="dropdown-option primary-font-regular"
                    onClick={() => handleDropdownSelect(option.value)}
                  >
                    {option.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="zo-sync-install-view-card">
          <img src={SHARED_SVGS.InvoicePDF} width={40} alt="" />
          <div className="zo-sync-install-view-card-content">
            <div className="zo-sync-install-view-card-content-heading primary-font-semibold">
              Unstructured Intelligent Processing
            </div>
            <div className="zo-sync-install-view-card-content-description primary-font-regular">
              Upload PDFs. Our AI extracts key details automatically, saving
              time and reducing manual entry. Best for scanned or document-based
              data.
            </div>
          </div>
          <ZoButton
            onClick={onClickInvoiceUpload}
            label={isInvoiceUploaded ? 'View Mapping' : 'Upload'}
            startIcon={<img src={SHARED_SVGS.UploadWhiteIcon} alt="" />}
            style={{ width: '120px' }}
          />
        </div>
      </div>
      <div className="zo-sync-install-view-external-system-section">
        <div className="zo-sync-install-view-external-system-section-heading primary-font-semibold">
          Syncing with External Systems
        </div>
        <div className="zo-sync-install-view-card">
          <img src={SHARED_PNGS.SFTPIcon} width={40} alt="" />
          <div className="zo-sync-install-view-card-content">
            <div className="zo-sync-install-view-card-content-heading primary-font-semibold">
              SFTP Credentials
            </div>
            <div className="zo-sync-install-view-card-content-description primary-font-regular">
              SFTP (Secure File Transfer Protocol) credentials allow ZöTok to
              securely connect with your server for syncing files such as
              invoices, ledgers, or ERP exports.
            </div>
          </div>
          <ZoButton
            onClick={onClickGenerateSftpCredentials}
            label={
              getSFTPCredentialsAPIResponse?.isSuccess &&
              getSFTPCredentialsAPIResponse?.data
                ? 'View'
                : 'Generate'
            }
            startIcon={<img src={SHARED_SVGS.GenerateKey} alt="" />}
            style={{ width: '120px' }}
          />
        </div>
        <div className="zo-sync-install-view-card">
          <img src={SHARED_SVGS.ZotokCircle} width={40} alt="" />
          <div className="zo-sync-install-view-card-content">
            <div className="zo-sync-install-view-card-content-heading primary-font-semibold">
              ZöSync Installer
            </div>
            <div className="zo-sync-install-view-card-content-description primary-font-regular">
              Supported for Windows 10 & above. Download the Windows app.
              Install and run it. Follow the on-screen instructions to connect
              with Tally.
            </div>
          </div>
          <ZoButton
            onClick={onZoSyncDownload}
            label={'Install'}
            startIcon={<img src={SHARED_SVGS.DownloadWhiteIcon} alt="" />}
            style={{ width: '120px' }}
          />
        </div>
      </div>
    </div>
  );
};
