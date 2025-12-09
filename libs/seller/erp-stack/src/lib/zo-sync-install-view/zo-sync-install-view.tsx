import React, { useEffect, useMemo, useState } from 'react';
import './zo-sync-install-view.scss';
import {
  ZoButton,
  ZoSwitch,
  ZoInputText,
  ZoToast,
} from '@zonofi/zo-components';
import {
  AllInclusiveTable,
  SHARED_PNGS,
  SHARED_SVGS,
  getDocumentAsync,
  useOuterClick,
} from '@zonofi/shared';
import {
  ColumnConfig,
  MasterEnum,
  getWorkspaceId,
  useAppSelector,
  useLazyGetColumnMappingStatusQuery,
  useLazyGetSFTPCredentialsQuery,
} from '@zonofi/seller-rtk-store';
import Popup from 'reactjs-popup';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';

const pdfDropdownOptions = [
  {
    value: 'invoice',
    label: 'Invoice',
    icon: SHARED_SVGS.Invoice,
  },
  {
    value: 'dispatch',
    label: 'Dispatch Note',
    icon: SHARED_SVGS.TruckDispatch,
  },
  {
    value: 'payment',
    label: 'Payment Receipt',
    icon: SHARED_SVGS.PaymentReceiptOutline,
  },
];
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
    value: MasterEnum.CART_INBOUND,
    label: 'Cart Order',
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
  onOpenPdfPreview: (type: string) => void;
  onClickGenerateSftpCredentials: () => void;
  getSFTPCredentialsAPIResponse?: ReturnType<
    typeof useLazyGetSFTPCredentialsQuery
  >[1];
  openPdfUpload: (type: string) => void;
}
export const ZoSyncInstallView: React.FC<ZoSyncInstallViewProps> = ({
  onFileUpload,
  onZoSyncDownload,
  onOpenPdfPreview,
  onClickGenerateSftpCredentials,
  getSFTPCredentialsAPIResponse,
  openPdfUpload,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [isInvalidFile, setIsInvalidFile] = useState<boolean>(false);
  const [dedupeEnabled, setDedupeEnabled] = useState(false);
  const [uniqueIdentifier, setUniqueIdentifier] = useState('');
  const [showToast, setShowToast] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getColumnMappingStatusAPI, getColumnMappingStatusAPIResponse] =
    useLazyGetColumnMappingStatusQuery();
  const noOfMappedStructuredColumns =
    getColumnMappingStatusAPIResponse?.data?.structuredColumnMappingStats?.filter(
      (item) => item.isMapped
    )?.length || 0;
  const noOfMappedUnstructuredColumns =
    getColumnMappingStatusAPIResponse?.data?.unstructuredColumnMappingStats?.filter(
      (item) => item.isMapped
    )?.length || 0;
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
        '.zo-sync-install-view-card-button-with-dropdown'
      )
    )
      return;
    setIsDropdownOpen(false);
  });
  const masterToName = (master: MasterEnum) => {
    switch (master) {
      case MasterEnum.CUSTOMER_MASTER:
        return 'Customer';
      case MasterEnum.PRODUCT_MASTER:
        return 'Product';
      case MasterEnum.DISPATCH_INBOUND:
        return 'Dispatch';
      case MasterEnum.INVOICE_INBOUND:
        return 'Invoice';
      case MasterEnum.LEDGER_DETAILS:
        return 'Ledger';
      case MasterEnum.PRICE_LIST:
        return 'Price List';
      case MasterEnum.CART_INBOUND:
        return 'Order';
      case MasterEnum.CFA_MASTER:
        return 'CFA';
      case MasterEnum.BEATPLAN_MASTER:
        return 'Beat Plan';
      case MasterEnum.DIVISION_MASTER:
        return 'Division';
      case MasterEnum.TRIALBALANCE_MASTER:
        return 'Trial Balance';
      default:
        return '';
    }
  };
  const columnConfig: Record<any, ColumnConfig> = {
    masterName: {
      name: 'Master',
    },
    lastUpdatedAt: {
      name: 'Last Updated At',
    },
    viewAction: {
      name: 'Action',
      alignment: 'flex-end',
      isComponent: true,
    },
  };
  const columns = useReactTableCell(columnConfig);

  const columnData = useMemo(() => {
    return (
      getColumnMappingStatusAPIResponse?.data?.unstructuredColumnMappingStats
        ?.filter((item) => item.isMapped)
        ?.map((item) => {
          let type = '';
          switch (item.master) {
            case MasterEnum.INVOICE_INBOUND:
              type = 'Invoice';
              break;
            case MasterEnum.DISPATCH_INBOUND:
              type = 'Dispatch';
              break;
            case MasterEnum.LEDGER_DETAILS:
              type = 'payment';
              break;
            default:
              break;
          }
          return {
            masterName: masterToName(item.master),
            lastUpdatedAt: item?.lastUpdatedAt
              ? moment(item?.lastUpdatedAt).format('DD-MM-YYYY')
              : '-',
            viewAction: (
              <ZoButton
                className="view-mapping-btn"
                style={{ width: 'max-content', border: 'none' }}
                label={'View Mapping'}
                onClick={() => {
                  onOpenPdfPreview(type?.toLowerCase());
                }}
                size="small"
                variant="secondary"
              />
            ),
          };
        }) || []
    );
  }, [getColumnMappingStatusAPIResponse]);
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

  useEffect(() => {
    getColumnMappingStatusAPI({
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  }, []);
  return (
    <div className="zo-sync-install-view">
      <div className="zo-sync-install-view-upload-section">
        <div className="zo-sync-install-view-upload-section-heading primary-font-semibold">
          File Uploads
        </div>
        <div className="zo-sync-install-view-card vertical">
          <div className="zo-sync-install-view-card-top">
            <img src={SHARED_SVGS.UploadIconFillBlue} width={40} alt="" />
            <div className="zo-sync-install-view-card-content">
              <div className="zo-sync-install-view-card-content-heading primary-font-semibold">
                Structured Column Mapping
              </div>
              <div className="zo-sync-install-view-card-content-description primary-font-regular">
                Upload your master files in CSV, TVS, XLS or XLSX and map
                columns to system fields for accurate import. Best for masters
                and records like customers, products, invoices, ledgers, price
                lists, and orders.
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
          <div className="zo-sync-install-view-card-divider"></div>
          {noOfMappedStructuredColumns > 0 && (
            <div className="zo-sync-install-view-card-bottom primary-font-regular">
              <img src={SHARED_SVGS.EditMapping} alt="" />
              Mapping done for:
              <div className="mapping-status-tags">
                {getColumnMappingStatusAPIResponse?.data?.structuredColumnMappingStats
                  ?.filter((data) => data?.isMapped)
                  ?.map((data) => (
                    <div className="mapping-status-tag primary-font-semibold">
                      <img src={SHARED_SVGS.TickDoneCheckGreen} alt="" />
                      {masterToName(data?.master)}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
        <div className="zo-sync-install-view-card vertical">
          <div className="zo-sync-install-view-card-top">
            <img src={SHARED_SVGS.InvoicePDF} width={40} alt="" />
            <div className="zo-sync-install-view-card-content">
              <div className="zo-sync-install-view-card-content-heading primary-font-semibold">
                Unstructured Intelligent Processing
              </div>
              <div className="zo-sync-install-view-card-content-description primary-font-regular">
                Upload PDFs. Our AI extracts key details automatically, saving
                time and reducing manual entry. Best for scanned or
                document-based data.
              </div>
            </div>
            <Popup
              trigger={
                <div className="upload-pdf-button primary-font-regular">
                  <img src={SHARED_SVGS.UploadWhiteIcon} alt="" />
                  Upload
                </div>
              }
              arrow={false}
              position="bottom right"
              on="click"
              closeOnDocumentClick
              contentStyle={{ marginTop: '4px' }}
            >
              <div className="upload-pdf-button-options">
                {pdfDropdownOptions?.map((option) => (
                  <div
                    key={option.value}
                    className="upload-pdf-button-options-option primary-font-regular"
                    onClick={() => {
                      openPdfUpload(option.value);
                    }}
                  >
                    <img src={option.icon} alt="" width={24} />
                    {option.label}
                  </div>
                ))}
              </div>
            </Popup>
          </div>
          {(columnData?.length || 0) > 0 && (
            <AllInclusiveTable
              columns={columns}
              data={columnData}
              wrapperClassName={'fixActionColumn zoho-install-view-table'}
            />
          )}
        </div>
        <div
          className="zo-sync-install-view-card vertical"
          style={{ display: 'none' }}
        >
          <div className="zo-sync-install-view-card-top">
            <img src={SHARED_SVGS.DeduplicationSetupIcon} width={40} alt="" />
            <div className="zo-sync-install-view-card-content">
              <div className="zo-sync-install-view-card-content-heading primary-font-semibold">
                Deduplication Setup
              </div>
              <div className="zo-sync-install-view-card-content-description primary-font-regular">
                To enable deduplication, customers must provide their unique
                identifier/deduplication key, which could be Firm name, Mobile
                number, Other customer specified number
              </div>
            </div>
            <div className="toggleSwitch-button primary-font-regular">
              <ZoSwitch
                checked={dedupeEnabled}
                onClick={() => setDedupeEnabled(!dedupeEnabled)}
                color="#2ABB7F"
              />
            </div>
          </div>
          {dedupeEnabled && (
            <div className="zo-sync-install-view-card-content-bottom primary-font-regular">
              <div className="zo-sync-install-view-card-divider"></div>
              <div className="uniqueIdentifierSec">
                <div className="custSec">
                  <img src={SHARED_SVGS.AddCustomerIcon} alt="" />
                  Customers
                </div>
                <div className="fieldSection">
                  <ZoInputText
                    title=""
                    name="uniqueIdentifier"
                    placeholder="Enter Unique Identifier"
                    value={uniqueIdentifier}
                    onBlur={(val) => setUniqueIdentifier(val)}
                    inputFieldProps={{
                      style: {},
                    }}
                  />
                  <ZoButton
                    label="Save"
                    size="small"
                    variant="secondary"
                    onClick={() => {
                      console.log('Saved:', uniqueIdentifier);
                      setShowToast(true);
                    }}
                    style={{
                      border: 'none',
                    }}
                  />
                </div>
              </div>
            </div>
          )}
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
      <ZoToast
        toastMessage="Unique identifier saved for customers"
        displayToast={showToast}
        type="success"
        toastTime={2}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
    </div>
  );
};
