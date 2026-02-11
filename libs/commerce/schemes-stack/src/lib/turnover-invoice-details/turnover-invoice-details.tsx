import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_SVGS,
  Tooltip,
} from '@zonofi/shared';
import React, { useMemo, useCallback, useState } from 'react';
import { useTurnoverInvoiceDetails } from './hooks';
import {
  GetString,
  ZoButton,
  ZoInputText,
  ZoInputTextArea,
  ZoToast,
  ZoTooltip,
} from '@zonofi/zo-components';
import './turnover-invoice-details.scss';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  InvoiceStatusEnum,
  useAppSelector,
  getConfigByTableKey,
  dispatch,
  updateColumnToggleState,
  ColumnKey,
  ListInputItemOptions,
  getSchemeType,
} from '@zonofi/seller-rtk-store';
import { turnoverInvoiceDetailsConfig } from './configs/turnover-invoice-details';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { CustomerDetailsDrawer } from '@zonofi/commerce-customers-stack';
import { CfaDetailsDrawer } from '@zonofi/commerce-cfa-stack';
import {
  ActivityLogDrawer,
  EditableCell,
  InvoiceStatusChip,
  ParsingStatusChip,
  ProductRemapDrawer,
  InvoiceFooterStrip,
  EditInvoiceFooterModal,
} from './components';
import Menu from '@mui/material/Menu';
import { Dialog, Button } from '@mui/material';
import { getFormattedAmount, toMajorCurrency } from '@zonofi/common';
import moment from 'moment';
import { DistributorRemapDrawer } from './components/distributor-remap-drawer/distributor-remap-drawer';
import { BuyerRemapDrawer } from './components/buyer-remap-drawer/buyer-remap-drawer';
import { getValidationStatusClass } from '../constants/turnover-validation-status';

// Helper to format firm name as Title Case (capitalize first letter of each word)
const toCapitalized = (text = '') =>
  text?.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());

// Helper to format currency with Rupee symbol and decimals
const formatCurrency = (
  amount: string | number
): { main: string; decimal: string } => {
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  const formatted = numAmount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const [main, decimal] = formatted.split('.');
  return { main, decimal: `.${decimal}` };
};

export const TurnoverInvoiceDetails: React.FC = () => {
  const schemeType = useAppSelector(getSchemeType);
  const {
    buyerDetails,
    closeRejectPopup,
    currentInvoicedItems,
    distributorDetails,
    invoiceObj,
    invoiceId,
    invoiceNumber,
    openRejectPopup,
    pageNo,
    pageSize,
    pagination,
    popupAnchor,
    rejectPopupOpen,
    setPageNo,
    setPageSize,
    summary,
    updateItem,
    navigate,
    handleApproveClick,
    handleApproveConfirm,
    handleApproveCancel,
    handleRejectConfirmClick,
    handleRejectConfirm,
    handleRejectCancel,
    approveConfirmDialogOpen,
    rejectConfirmDialogOpen,
    rejectReason,
    setRejectReason,
    isUpdating,
    getWorkspaceDocumentAPIResponse,
    onOpenProductRemapDrawer,
    onCloseProductRemapDrawer,
    productRemapDrawerData,
    openDistributorRemapDrawer,
    openBuyerRemapDrawer,
    onDistributorRemapClick,
    onCloseDistrbutorRemapDrawer,
    onBuyerRemapClick,
    onCloseBuyerRemapDrawer,
    refetchInvoiceDetails,
    getContributionAmount,
    isEditable,
    navigateBack,
    setToastObj,
    toastObj,
    evaluationStatus,
    onEvaluateClick,
    isDistributorNotFound,
    isBuyerNotFound,
    updateTotalInvoiceAmount,
    updateInvoiceFooterFields,
  } = useTurnoverInvoiceDetails();

  const [openActivityLogDrawer, setOpenActivityLogDrawer] = useState(false);
  const [isCustomerDetailsDrawerOpen, setIsCustomerDetailsDrawerOpen] =
    useState(false);
  const [isCfaDetailsDrawerOpen, setIsCfaDetailsDrawerOpen] = useState(false);
  const [invoiceMenuAnchor, setInvoiceMenuAnchor] =
    useState<null | HTMLElement>(null);
  const [isFooterEditModalOpen, setIsFooterEditModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<{
    fieldName: string;
    currentValue: any;
  } | null>(null);

  const invoiceLinks =
    (getWorkspaceDocumentAPIResponse?.data?.data as
      | { fileName?: string; presignedUrl: string }[]
      | undefined) ?? [];
  const hasMultipleInvoices = invoiceLinks.length > 1;

  // Get table config from Redux for column visibility state
  const tableConfig = useAppSelector(
    getConfigByTableKey('turnoverInvoiceDetailsConfig')
  );

  // Extract additional columns from config
  const additionalColumns = useMemo(() => {
    if (
      !turnoverInvoiceDetailsConfig ||
      typeof turnoverInvoiceDetailsConfig !== 'object'
    ) {
      return [];
    }
    return Object.keys(turnoverInvoiceDetailsConfig)
      .filter((key) => turnoverInvoiceDetailsConfig[key]?.isAdditional)
      .map((filteredKey) => ({
        ...turnoverInvoiceDetailsConfig[filteredKey],
        id: filteredKey as ColumnKey,
        key: filteredKey as ColumnKey,
        isVisible: tableConfig?.[filteredKey]?.isVisible ?? false,
      }));
  }, [tableConfig]);

  const totalInvoiceAmount = useMemo(() => {
    return toMajorCurrency(Number(summary?.totalAmount));
  }, [summary?.totalAmount]);

  // Handle column visibility changes for additional columns
  const handleSetColumns = useCallback(
    (val: { key: ColumnKey; value: boolean }) => {
      dispatch(
        updateColumnToggleState({
          key: 'turnoverInvoiceDetailsConfig',
          toggleColumn: val.key,
        })
      );
    },
    []
  );

  // Filter config based on column visibility (including additional columns)
  const filteredColumnConfig = useMemo(() => {
    const filtered: Record<string, any> = {};

    if (
      !turnoverInvoiceDetailsConfig ||
      typeof turnoverInvoiceDetailsConfig !== 'object'
    ) {
      return filtered;
    }

    // Add regular columns
    Object.entries(turnoverInvoiceDetailsConfig).forEach(
      ([key, config]: [string, any]) => {
        if (!config.isAdditional) {
          const isVisible =
            tableConfig?.[key]?.isVisible ?? config.isVisible !== false;
          if (isVisible) {
            filtered[key] = config;
          }
        }
      }
    );

    // Add visible additional columns
    additionalColumns.forEach((col) => {
      if (col.isVisible) {
        filtered[col.key] = {
          name: col.name,
          isAdditional: true,
          alignment: col.alignment || 'flex-start',
        };
      }
    });

    return filtered;
  }, [tableConfig, additionalColumns]);

  const columns = useReactTableCell(filteredColumnConfig as any);

  const handleBack = () => {
    navigate(-1);
  };

  const handleFirmClick = (firmName: string, type: 'distributor' | 'buyer') => {
    if (type === 'distributor' && distributorDetails?.id)
      setIsCfaDetailsDrawerOpen(true);
    if (type === 'buyer' && buyerDetails?.id)
      setIsCustomerDetailsDrawerOpen(true);
  };

  const handleFooterFieldClick = (fieldName: string, currentValue: any) => {
    if (isEditable) {
      setEditingField({ fieldName, currentValue });
      setIsFooterEditModalOpen(true);
    }
  };

  const handleFooterSave = async (footerData: any) => {
    try {
      await updateInvoiceFooterFields(footerData);
      setToastObj({
        displayToast: true,
        toastMessage: 'Invoice footer updated successfully',
        type: 'success',
      });
    } catch (error) {
      setToastObj({
        displayToast: true,
        toastMessage: 'Failed to update invoice footer',
        type: 'error',
      });
      throw error; // Re-throw to let modal handle the error state
    }
  };

  const renderWithTruncation = (text?: string, maxLength = 12) => {
    if (!text || text.length <= maxLength) {
      return text || '-';
    }

    return (
      <Tooltip title={text}>
        <span>{`${text.substring(0, maxLength)}...`}</span>
      </Tooltip>
    );
  };

  const formatDate = (date?: string) => {
    return date ? moment(date).format('DD/MM/YY') : '-';
  };

  const getColumnData = useMemo(() => {
    return currentInvoicedItems?.map((item) => {
      const isMapped = item?.parsingStatus === 'MAPPED';
      // Parsed = original invoice text only (mapped_product_name). Do NOT fall back to productName.
      const parsedInvoiceName = item?.invoiceProductName ?? '';
      return {
        sNo: item?.sNo || '-',
        skuCode: item?.skuCode || '-',
        productName: (
          <div className="product product-name-cell">
            {isMapped ? (
              <>
                <ZoTooltip
                  title={item?.productName}
                  hideIcon={true}
                  arrowDirection={'bottom'}
                >
                  <span className="product-name primary-font-regular">
                    {item?.productName}
                  </span>
                </ZoTooltip>
                <span className="product-name-parsed primary-font-regular">
                  Parsed: {parsedInvoiceName || '-'}
                </span>
              </>
            ) : (
              <ZoTooltip
                title={item?.productName}
                hideIcon={true}
                arrowDirection={'bottom'}
              >
                <span className="product-name primary-font-regular">
                  {item?.productName}
                </span>
              </ZoTooltip>
            )}
            {isEditable && (
              <span
                className="text-btn primary-font-semibold"
                onClick={() => {
                  onOpenProductRemapDrawer(
                    item?.id ?? '',
                    item?.productName ?? ''
                  );
                }}
              >
                {isMapped ? 'Replace Product' : 'Find Product'}
              </span>
            )}
          </div>
        ),
        hsn: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'hsn'}
            value={item?.hsn}
            updateItem={updateItem}
          />
        ) : (
          item?.hsn || '-'
        ),
        qty: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'qty'}
            value={item?.qty}
            updateItem={updateItem}
          />
        ) : (
          item?.qty || '-'
        ),
        appliedScheme: item?.appliedScheme || '-',
        price: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'price'}
            value={item?.price}
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : (
          `₹ ${item?.price}`
        ),
        discountPercentage: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'discount'}
            value={item?.discount}
            updateItem={updateItem}
            endAdornment={<span className="primary-font-regular">%</span>}
          />
        ) : (
          `${item?.discount} %`
        ),
        totalAmount: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'totalAmount'}
            value={item?.totalAmount}
            updateItem={updateItem}
          />
        ) : (
          `${item?.totalAmount}`
        ),
        contributionAmount:
          item?.contribution != null && item?.contribution !== undefined
            ? schemeType === 'POINTS'
              ? item.contribution.toString()
              : getFormattedAmount(item.contribution)
            : '-',
        remarks:
          item?.parsingStatus !== 'MAPPED'
            ? 'Product Not Found'
            : item?.remarks,
        parsingStatus: <ParsingStatusChip status={item?.parsingStatus} />,
        cgst: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'cgst'}
            value={item?.cgst ? item?.cgst / 100 : 0}
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.cgst !== null && item?.cgst !== undefined ? (
          getFormattedAmount(item.cgst ? item?.cgst : 0)
        ) : (
          '-'
        ),
        sgst: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'sgst'}
            value={item?.sgst ? item?.sgst / 100 : 0}
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.sgst !== null && item?.sgst !== undefined ? (
          getFormattedAmount(item.sgst ? item?.sgst : 0)
        ) : (
          '-'
        ),
        igst: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'igst'}
            value={item?.igst ? item?.igst / 100 : 0}
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.igst !== null && item?.igst !== undefined ? (
          getFormattedAmount(item.igst ? item?.igst / 100 : 0)
        ) : (
          '-'
        ),
        cgst_percentage:
          item?.cgst_percentage !== null && item?.cgst_percentage !== undefined
            ? `${item.cgst_percentage.toFixed(2)}%`
            : '-',
        sgst_percentage:
          item?.sgst_percentage !== null && item?.sgst_percentage !== undefined
            ? `${item.sgst_percentage.toFixed(2)}%`
            : '-',
        igst_percentage:
          item?.igst_percentage !== null && item?.igst_percentage !== undefined
            ? `${item.igst_percentage.toFixed(2)}%`
            : '-',
        uom: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'uom'}
            value={item?.uom}
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : (
          item?.uom || '-'
        ),
        unit_price_with_tax: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'unit_price_with_tax'}
            value={
              item?.unit_price_with_tax ? item?.unit_price_with_tax / 100 : 0
            }
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.unit_price_with_tax !== null &&
          item?.unit_price_with_tax !== undefined ? (
          getFormattedAmount(
            item.unit_price_with_tax ? item?.unit_price_with_tax / 100 : 0
          )
        ) : (
          '-'
        ),
        secondary_discount: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'secondary_discount'}
            value={
              item?.secondary_discount ? item?.secondary_discount / 100 : 0
            }
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.secondary_discount !== null &&
          item?.secondary_discount !== undefined ? (
          getFormattedAmount(
            item.secondary_discount ? item?.secondary_discount / 100 : 0
          )
        ) : (
          '-'
        ),
        cumulative_discount: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'cumulative_discount'}
            value={
              item?.cumulative_discount ? item?.cumulative_discount / 100 : 0
            }
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.cumulative_discount !== null &&
          item?.cumulative_discount !== undefined ? (
          getFormattedAmount(
            item.cumulative_discount ? item?.cumulative_discount / 100 : 0
          )
        ) : (
          '-'
        ),
        discount_amount: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'discount_amount'}
            value={item?.discount_amount ? item?.discount_amount / 100 : 0}
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.discount_amount !== null &&
          item?.discount_amount !== undefined ? (
          getFormattedAmount(
            item.discount_amount ? item?.discount_amount / 100 : 0
          )
        ) : (
          '-'
        ),
        gst_percentage: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'gst_percentage'}
            value={item?.gst_percentage}
            updateItem={updateItem}
            endAdornment={<span className="primary-font-regular">%</span>}
          />
        ) : item?.gst_percentage !== null &&
          item?.gst_percentage !== undefined ? (
          `${item.gst_percentage}%`
        ) : (
          '-'
        ),
        gst_amount: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'gst_amount'}
            value={item?.gst_amount ? item?.gst_amount / 100 : 0}
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.gst_amount !== null && item?.gst_amount !== undefined ? (
          getFormattedAmount(item.gst_amount ? item?.gst_amount / 100 : 0)
        ) : (
          '-'
        ),
        total_amount_with_tax: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'total_amount_with_tax'}
            value={
              item?.total_amount_with_tax
                ? item?.total_amount_with_tax / 100
                : 0
            }
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.total_amount_with_tax !== null &&
          item?.total_amount_with_tax !== undefined ? (
          getFormattedAmount(
            item.total_amount_with_tax ? item?.total_amount_with_tax : 0
          )
        ) : (
          '-'
        ),
        taxable_value: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'taxable_value'}
            value={item?.taxable_value ? item?.taxable_value / 100 : 0}
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.taxable_value !== null &&
          item?.taxable_value !== undefined ? (
          getFormattedAmount(item.taxable_value ? item?.taxable_value : 0)
        ) : (
          '-'
        ),
        header_discount_percentage: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'header_discount_percentage'}
            value={item?.header_discount_percentage}
            updateItem={updateItem}
            endAdornment={<span className="primary-font-regular">%</span>}
          />
        ) : item?.header_discount_percentage !== null &&
          item?.header_discount_percentage !== undefined ? (
          `${item.header_discount_percentage}%`
        ) : (
          '-'
        ),
        header_discount_amount: isEditable ? (
          <EditableCell
            rowId={item?.rowId}
            field={'header_discount_amount'}
            value={
              item?.header_discount_amount
                ? item?.header_discount_amount / 100
                : 0
            }
            updateItem={updateItem}
            startAdornment={<span className="primary-font-regular">₹</span>}
          />
        ) : item?.header_discount_amount !== null &&
          item?.header_discount_amount !== undefined ? (
          getFormattedAmount(
            item.header_discount_amount ? item?.header_discount_amount / 100 : 0
          )
        ) : (
          '-'
        ),
      };
    });
  }, [currentInvoicedItems, isEditable, updateItem]);

  console.log('get column data', getColumnData);
  return (
    <div className="turnover-invoice-details">
      <div className="turnover-invoice-details-header">
        <div className="turnover-invoice-details-header-left">
          <img
            src={SHARED_SVGS.LeftArrowIcon}
            alt="back"
            className="left-arrow-icon"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleBack()}
            onClick={navigateBack}
          />
          <div className="invoice-details">
            <span className="invoice-name primary-font-semibold">
              Inv No: {invoiceObj?.name ?? '-'}
            </span>
            <span className="invoice-date primary-font-regular">
              Inv Date:{' '}
              {invoiceObj?.invoiceDate
                ? moment(invoiceObj?.invoiceDate).format('DD/MM/YY')
                : '-'}
            </span>
          </div>
          <InvoiceStatusChip status={invoiceObj?.status} />
          {(invoiceObj?.validationStatus === 'DUPLICATE_INVOICE' ||
            invoiceObj?.validationStatus === 'Duplicate Invoice') && (
            <span
              className={getValidationStatusClass('Duplicate Invoice')}
              style={{ marginLeft: 8 }}
            >
              <GetString text="Duplicate Invoice" fontSize="12px" />
            </span>
          )}
        </div>
        <div className="turnover-invoice-details-header-right">
          {invoiceObj?.status === 'APPROVED' ? (
            <>
              <div className="approved-by">
                <span className="approved-by-heading primary-font-semibold">
                  ✅ Approved by:
                </span>
                <span className="approved-by-name primary-font-regular">
                  {renderWithTruncation(invoiceObj?.approvedBy)}
                  {' on '}
                  {formatDate(invoiceObj?.approvedDate)}
                </span>
              </div>
              <div className="header-right-separator" />
            </>
          ) : (
            invoiceObj?.status === 'REJECTED' && (
              <>
                <div className="rejected-by">
                  <span className="rejected-by-heading primary-font-semibold">
                    ❌ Rejected by:
                  </span>
                  <span className="rejected-by-name primary-font-regular">
                    {renderWithTruncation(invoiceObj?.rejectedBy)}
                    {' on '}
                    {formatDate(invoiceObj?.rejectedDate)}
                  </span>
                </div>
                <div className="header-right-separator" />
              </>
            )
          )}
          <div className="submitted-by">
            <span className="submitted-by-heading primary-font-semibold">
              Submitted by:
            </span>
            <span className="submitted-by-name primary-font-regular">
              {renderWithTruncation(invoiceObj?.submittedBy)}
              {' on '}
              {formatDate(invoiceObj?.submittedDate)}
            </span>
          </div>
          <div className="header-right-separator" />
          <div className="header-actions">
            <button
              className="activity-log-btn"
              onClick={() => setOpenActivityLogDrawer(true)}
            >
              <img src={SHARED_SVGS.ClockBlackIcon} alt="" />
              <span className="primary-font-semibold">Activity Log</span>
            </button>
            {invoiceLinks.length > 0 && (
              <>
                {hasMultipleInvoices ? (
                  <>
                    <ZoTooltip
                      title={
                        <ul
                          className="view-invoice-tooltip-list"
                          style={{ padding: 0, paddingLeft: '20px', margin: 0 }}
                        >
                          <li className="primary-font-regular">
                            Click to choose an invoice to view.
                          </li>
                          <li className="primary-font-regular">
                            Each opens in a new tab.
                          </li>
                        </ul>
                      }
                      hideIcon={true}
                      arrowDirection="bottom"
                      theme="dark"
                      tooltipStyle={{ maxWidth: '400px' }}
                      buttonStyle={{ padding: '8px 16px' }}
                    >
                      <button
                        type="button"
                        className="view-invoice-btn"
                        onClick={(e) => setInvoiceMenuAnchor(e.currentTarget)}
                        aria-haspopup="listbox"
                        aria-expanded={Boolean(invoiceMenuAnchor)}
                      >
                        <span className="view-invoice-btn-text primary-font-regular">
                          View Invoices ({invoiceLinks.length})
                        </span>
                        <img
                          src={SHARED_SVGS.Navigation}
                          alt=""
                          className="view-invoice-chevron"
                        />
                      </button>
                    </ZoTooltip>
                    <Menu
                      open={Boolean(invoiceMenuAnchor)}
                      anchorEl={invoiceMenuAnchor}
                      onClose={() => setInvoiceMenuAnchor(null)}
                      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                      slotProps={{
                        paper: {
                          className: 'view-invoices-menu-paper',
                        },
                      }}
                      MenuListProps={{
                        className: 'view-invoices-menu-list',
                        'aria-label': 'Invoices list',
                      }}
                    >
                      {invoiceLinks.map((item, index) => (
                        <div
                          key={item.presignedUrl}
                          className="view-invoices-menu-item-wrap"
                        >
                          <a
                            href={item.presignedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="view-invoices-menu-item"
                            onClick={() => setInvoiceMenuAnchor(null)}
                          >
                            <span className="view-invoices-menu-item-icon">
                              <img src={SHARED_SVGS.Navigation} alt="" />
                            </span>
                            <span className="view-invoices-menu-item-label primary-font-regular">
                              {item.fileName || `Invoice ${index + 1}`}
                            </span>
                          </a>
                        </div>
                      ))}
                    </Menu>
                  </>
                ) : (
                  <ZoTooltip
                    title={
                      <ul
                        className="view-invoice-tooltip-list"
                        style={{ padding: 0, paddingLeft: '20px', margin: 0 }}
                      >
                        <li className="primary-font-regular">
                          Opens in a new tab with a click.
                        </li>
                        <li className="primary-font-regular">
                          Right-click and choose Split view to see pages side by
                          side.
                        </li>
                      </ul>
                    }
                    hideIcon={true}
                    arrowDirection="bottom"
                    theme="dark"
                    tooltipStyle={{ maxWidth: '400px' }}
                    buttonStyle={{ padding: '8px 16px' }}
                  >
                    <a
                      className="view-invoice-btn"
                      href={invoiceLinks[0]?.presignedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="view-invoice-btn-text primary-font-regular">
                        View Invoice
                      </span>
                      <img src={SHARED_SVGS.Navigation} alt="" />
                    </a>
                  </ZoTooltip>
                )}
              </>
            )}
          </div>
          {invoiceObj?.status === 'PENDING' && (
            <>
              <div className="header-right-separator" />
              <div className="turnover-invoice-details-header-right-buttons">
                <Menu
                  open={rejectPopupOpen}
                  anchorEl={popupAnchor}
                  onClose={closeRejectPopup}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                  sx={{
                    '& .MuiList-root': {
                      padding: '0px',
                    },
                  }}
                >
                  <div className="reject-popup">
                    <div className="reject-popup-header">
                      <span className="reject-popup-header-text primary-font-semibold">
                        Reason for Rejection
                      </span>
                      <img
                        src={SHARED_SVGS.CloseWhiteIcon}
                        alt="close"
                        className="reject-popup-close-icon"
                        onClick={closeRejectPopup}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) =>
                          e.key === 'Enter' && closeRejectPopup()
                        }
                      />
                    </div>
                    <div className="reject-popup-body">
                      <ZoInputTextArea
                        onChange={(
                          e: React.ChangeEvent<HTMLTextAreaElement>
                        ): void => {
                          setRejectReason(e.target.value);
                        }}
                        value={rejectReason}
                        placeholder="Enter reason for rejection"
                        minRows={3}
                        inputTextAreaStyle={{
                          resize: 'none',
                        }}
                      />
                    </div>
                    <div className="reject-popup-buttons">
                      <ZoButton
                        onClick={handleRejectConfirm}
                        className="reject-btn reject-popup-reject-btn"
                        label={'Reject'}
                        disabled={isUpdating || !rejectReason.trim()}
                      />
                      <ZoButton
                        onClick={closeRejectPopup}
                        className="cancel-btn"
                        label={'Cancel'}
                        disabled={isUpdating}
                      />
                    </div>
                  </div>
                </Menu>
                <ZoButton
                  onClick={openRejectPopup}
                  label={'Reject'}
                  className="reject-btn"
                  startIcon={<img src={SHARED_SVGS.CloseWhiteIcon} alt="" />}
                  disabled={isUpdating}
                />
                {invoiceObj?.validationStatus !== 'DUPLICATE_INVOICE' && (
                  <ZoButton
                    onClick={handleApproveClick}
                    label={'Approve'}
                    className="approve-btn"
                    startIcon={<img src={SHARED_SVGS.WhiteTick} alt="" />}
                    disabled={isUpdating}
                  />
                )}
              </div>
            </>
          )}
        </div>
      </div>
      <div className="turnover-invoice-details-summary">
        <div className="summary-card">
          <div className="summary-card-header">
            <span className="summary-card-header-text primary-font-bold">
              Distributor / CFA Details
            </span>
            {isEditable && (
              <ZoButton
                label={'Remap'}
                onClick={onDistributorRemapClick}
                startIcon={<img src={SHARED_SVGS.ReplaceBlueIcon} alt="" />}
                className="remap-btn"
              />
            )}
          </div>
          <div className="summary-card-body">
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Firm Name:
              </span>
              <span
                className={`summary-card-body-item-value summary-card-firm-name-row ${
                  isDistributorNotFound
                    ? 'summary-card-firm-name--not-found'
                    : ''
                }`}
              >
                <button
                  className={`capitalize primary-font-regular ${
                    isDistributorNotFound
                      ? 'summary-card-firm-link summary-card-firm-link--not-found'
                      : 'summary-card-firm-link'
                  }`}
                  onClick={() =>
                    handleFirmClick(distributorDetails?.name, 'distributor')
                  }
                >
                  {toCapitalized(distributorDetails?.name || '') || '-'}
                </button>
                {isDistributorNotFound && (
                  <span className="summary-card-not-found-tag">Not found</span>
                )}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Address:
              </span>
              <span className="summary-card-body-item-value capitalize primary-font-regular">
                {distributorDetails?.address?.toLowerCase()}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Phone Number:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails.phone}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Email ID:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails?.emailId}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                GST Number:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {distributorDetails?.gstNumber}
              </span>
            </div>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-card-header">
            <span className="summary-card-header-text primary-font-bold">
              Buyer Details
            </span>
            {isEditable && (
              <ZoButton
                label={'Remap'}
                onClick={onBuyerRemapClick}
                startIcon={<img src={SHARED_SVGS.ReplaceBlueIcon} alt="" />}
                className="remap-btn"
              />
            )}
          </div>
          <div className="summary-card-body">
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Firm Name:
              </span>
              <span
                className={`summary-card-body-item-value summary-card-firm-name-row ${
                  isBuyerNotFound ? 'summary-card-firm-name--not-found' : ''
                }`}
              >
                <button
                  className={`capitalize primary-font-regular ${
                    isBuyerNotFound
                      ? 'summary-card-firm-link summary-card-firm-link--not-found'
                      : 'summary-card-firm-link'
                  }`}
                  onClick={() => handleFirmClick(buyerDetails?.name, 'buyer')}
                >
                  {toCapitalized(buyerDetails?.name || '') || '-'}
                </button>
                {isBuyerNotFound && (
                  <span className="summary-card-not-found-tag">Not found</span>
                )}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Address:
              </span>
              <span className="summary-card-body-item-value capitalize primary-font-regular">
                {buyerDetails?.address?.toLowerCase()}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Phone Number:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {buyerDetails.phone}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                Email ID:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {buyerDetails?.emailId}
              </span>
            </div>
            <div className="summary-card-body-item">
              <span className="summary-card-body-item-key primary-font-semibold">
                GST Number:
              </span>
              <span className="summary-card-body-item-value primary-font-regular">
                {buyerDetails?.gstNumber}
              </span>
            </div>
          </div>
        </div>
        <div className="summary-card">
          <div className="summary-card-header">
            <span className="summary-card-header-text primary-font-bold">
              Summary
            </span>
          </div>
          <div className="summary-card-amount">
            <div className="amount-container">
              <div className="amount-container-item">
                <span className="amount-container-item-heading primary-font-semibold">
                  Total Invoice Amount
                </span>
                {isEditable ? (
                  <ZoInputText
                    name=""
                    onBlur={(val) => {
                      updateTotalInvoiceAmount(val);
                    }}
                    inputFieldProps={{
                      type: 'number',
                      style: { fontWeight: 700 },
                    }}
                    startAdornment={
                      <span className="primary-font-bold">₹</span>
                    }
                    containerStyles={{
                      width: '200px',
                    }}
                    value={totalInvoiceAmount}
                  />
                ) : (
                  <span className="amount-container-item-text primary-font-bold">
                    <span className="amount-main">
                      {getFormattedAmount(Number(summary?.totalAmount))}
                    </span>
                  </span>
                )}
              </div>
              <div className="amount-container-item" style={{ gap: '8px' }}>
                <span className="amount-container-item-heading primary-font-semibold">
                  Our Products Amount
                </span>
                <span className="amount-container-item-text primary-font-bold">
                  <span className="rupee-symbol">₹</span>
                  <span className="amount-main">
                    {formatCurrency(summary?.productsAmount).main}
                  </span>
                  <span className="amount-decimal">
                    {formatCurrency(summary?.productsAmount).decimal}
                  </span>
                </span>
              </div>
            </div>
          </div>
          {invoiceObj?.status !== 'REJECTED' ? (
            <div className="contribution-amount">
              <span className="c primary-font-semibold">Contribution</span>
              <div className="contribution-amount-content primary-font-bold">
                {schemeType !== 'POINTS' && (
                  <span className="contribution-rupee">₹</span>
                )}
                {(() => {
                  const contrib = formatCurrency(summary?.contributedAmount);
                  return (
                    <>
                      <span className="contribution-main">{contrib.main}</span>
                      {contrib.decimal !== '.00' && (
                        <span className="contribution-decimal primary-font-regular">
                          {contrib.decimal}
                        </span>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          ) : (
            <div className="rejection-reason">
              <span className="rejection-reason-header primary-font-semibold">
                Reason for Rejection
              </span>
              <div className="rejection-reason-content primary-font-regular">
                <span className="rejection-reason-content-text">
                  {invoiceObj?.remarks || '-'}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="turnover-invoice-details-table">
        {/* <div className="turnover-invoice-details-table-title">
          <span className="table-section-title primary-font-bold">
            Invoice Details
          </span>
        </div> */}
        <div className="turnover-invoice-details-table-header">
          <CustomHeader
            left={['heading']}
            right={['search', 'filter', 'columns', 'break', 'pagination']}
            pagination={{
              startRecord: pagination.startRecord,
              endRecord: pagination.endRecord,
              lastPage: Math.ceil(pagination.totalRecords / pageSize),
              pageNo: pageNo,
              setPageNo: setPageNo,
              totalRecords: pagination.totalRecords,
              pageSize: pageSize,
              setPageSize: setPageSize,
            }}
            search={{
              placeholderText: 'Search Invoice Items',
              handleKeyEnter: () => {},
              showEnterIcon: true,
            }}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.turnoverInvoiceStatus,
                // ListInputItemOptions.schemeType,
              ],
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: handleSetColumns,
            }}
            heading={{
              text: `Invoice Items (${pagination.totalRecords})`,
              fontSize: 14,
            }}
          />
          {!productRemapDrawerData?.open && <AppliedSmartFilterView />}
        </div>
        <AllInclusiveTable columns={columns} data={getColumnData} />
      </div>

      <InvoiceFooterStrip
        data={{
          freight_charges: invoiceObj?.freight_charges,
          discount_amount: invoiceObj?.discount_amount,
          gst_amount: invoiceObj?.gst_amount,
          total_quantity: invoiceObj?.total_quantity,
        }}
        isEditable={isEditable}
        onFieldClick={handleFooterFieldClick}
      />

      {/* {!evaluationStatus && (
        <div className="turnover-invoice-details-footer">
          <span className="turnover-invoice-details-footer-text primary-font-regular">
            <img src={SHARED_SVGS.InfoNew} alt="" />
            Some details are updated but not evaluated. Please Evaluate the
            changes
          </span>
          <ZoButton
            onClick={() => {
              onEvaluateClick(invoiceNumber);
            }}
            label={'Evaluate'}
            className="evaluate-btn"
          />
        </div>
      )} */}

      {/* Approve Confirmation Dialog */}
      <Dialog
        open={approveConfirmDialogOpen}
        onClose={handleApproveCancel}
        PaperProps={{
          sx: {
            borderRadius: '8px',
            padding: '24px',
            minWidth: '400px',
          },
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              fontSize: '18px',
              fontFamily: 'Segoe-UI-SemiBold',
              color: '#101828',
            }}
            className="primary-font-semibold"
          >
            Approve Invoice
          </div>
          <div
            style={{
              fontSize: '14px',
              fontFamily: 'Segoe-UI-Regular',
              color: '#667085',
            }}
            className="primary-font-regular"
          >
            Are you sure you want to approve{' '}
            <span style={{ fontFamily: 'Segoe-UI-SemiBold' }}>
              {invoiceObj?.name}
            </span>
            ? This action will mark the invoice as approved.
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px',
              marginTop: '8px',
            }}
          >
            <Button
              onClick={handleApproveCancel}
              disabled={isUpdating}
              sx={{
                textTransform: 'none',
                color: '#667085',
                fontFamily: 'Segoe-UI-Regular',
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleApproveConfirm}
              disabled={isUpdating}
              variant="contained"
              sx={{
                textTransform: 'none',
                backgroundColor: '#33A7E8',
                fontFamily: 'Segoe-UI-SemiBold',
                '&:hover': {
                  backgroundColor: '#2A8FD4',
                },
              }}
            >
              {isUpdating ? 'Approving...' : 'Approve'}
            </Button>
          </div>
        </div>
      </Dialog>

      {/* Reject Confirmation Dialog */}
      <Dialog
        open={rejectConfirmDialogOpen}
        onClose={handleRejectCancel}
        PaperProps={{
          sx: {
            borderRadius: '8px',
            padding: '24px',
            minWidth: '400px',
          },
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div
            style={{
              fontSize: '18px',
              fontFamily: 'Segoe-UI-SemiBold',
              color: '#101828',
            }}
            className="primary-font-semibold"
          >
            Reject Invoice
          </div>
          <div
            style={{
              fontSize: '14px',
              fontFamily: 'Segoe-UI-Regular',
              color: '#667085',
            }}
            className="primary-font-regular"
          >
            Are you sure you want to reject{' '}
            <span style={{ fontFamily: 'Segoe-UI-SemiBold' }}>
              {invoiceObj?.name}
            </span>
            ? This action cannot be undone.
          </div>
          {rejectReason && (
            <div
              style={{
                fontSize: '14px',
                fontFamily: 'Segoe-UI-Regular',
                color: '#101828',
                backgroundColor: '#F9FAFB',
                padding: '12px',
                borderRadius: '4px',
              }}
              className="primary-font-regular"
            >
              <div
                style={{
                  fontFamily: 'Segoe-UI-SemiBold',
                  marginBottom: '4px',
                }}
                className="primary-font-semibold"
              >
                Reason:
              </div>
              {rejectReason}
            </div>
          )}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px',
              marginTop: '8px',
            }}
          >
            <Button
              onClick={handleRejectCancel}
              disabled={isUpdating}
              sx={{
                textTransform: 'none',
                color: '#667085',
                fontFamily: 'Segoe-UI-Regular',
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleRejectConfirm}
              disabled={isUpdating}
              variant="contained"
              sx={{
                textTransform: 'none',
                backgroundColor: '#DD360C',
                fontFamily: 'Segoe-UI-SemiBold',
                '&:hover': {
                  backgroundColor: '#C02E0A',
                },
              }}
            >
              {isUpdating ? 'Rejecting...' : 'Reject'}
            </Button>
          </div>
        </div>
      </Dialog>
      <DistributorRemapDrawer
        open={openDistributorRemapDrawer}
        onClose={onCloseDistrbutorRemapDrawer}
        invoiceName={invoiceObj?.name || '-'}
        invoiceId={invoiceId}
        invoiceNumber={distributorDetails?.invoiceNumber}
        invoiceDate={distributorDetails?.invoiceDate}
        onSuccess={() => {
          // Refetch invoice details after successful remap
          refetchInvoiceDetails();
          // Automatically evaluate invoice after successful distributor remapping
          if (invoiceNumber) {
            onEvaluateClick(invoiceNumber);
          }
        }}
        setToastObj={setToastObj}
      />
      <BuyerRemapDrawer
        open={openBuyerRemapDrawer}
        onClose={onCloseBuyerRemapDrawer}
        invoiceName={invoiceObj?.name || '-'}
        invoiceId={invoiceId}
        onSuccess={() => {
          // Refetch invoice details after successful remap
          refetchInvoiceDetails();
          // Automatically evaluate invoice after successful buyer remapping
          if (invoiceNumber) {
            onEvaluateClick(invoiceNumber);
          }
        }}
        setToastObj={setToastObj}
      />
      <ActivityLogDrawer
        open={openActivityLogDrawer}
        onClose={() => setOpenActivityLogDrawer(false)}
        invoiceName={invoiceObj?.name || '-'}
        invoiceStatus={
          invoiceObj?.status as 'APPROVED' | 'REJECTED' | 'PENDING'
        }
        submittedBy={invoiceObj?.submittedBy}
        submittedDate={
          invoiceObj?.submittedDate
            ? moment(invoiceObj?.submittedDate).format('DD/MM/YY, hh:mm A')
            : '-'
        }
        invoiceId={invoiceId}
      />
      <ZoToast
        displayToast={toastObj.displayToast}
        toastMessage={toastObj.toastMessage}
        startAdornment={
          toastObj.type === 'success' ? (
            <SHARED_SVGS.VerificationSuccess />
          ) : (
            <SHARED_SVGS.ErrorInfoComponent />
          )
        }
      />
      <ProductRemapDrawer
        drawerData={productRemapDrawerData}
        onClose={onCloseProductRemapDrawer}
        productName={productRemapDrawerData?.productName ?? ''}
        onSuccess={() => {
          setToastObj({
            displayToast: true,
            toastMessage: 'Product Remapped Successfully',
            type: 'success',
          });
          refetchInvoiceDetails();
          getContributionAmount();
          // Automatically evaluate invoice after successful product remapping
          if (invoiceNumber) {
            onEvaluateClick(invoiceNumber);
          }
        }}
      />
      {isCustomerDetailsDrawerOpen && (
        <CustomerDetailsDrawer
          open={isCustomerDetailsDrawerOpen}
          closeDrawer={() => setIsCustomerDetailsDrawerOpen(false)}
          selectedId={buyerDetails.id}
          setIsCustomerDetailsDrawerOpen={setIsCustomerDetailsDrawerOpen}
        />
      )}
      {isCfaDetailsDrawerOpen && (
        <CfaDetailsDrawer
          open={isCfaDetailsDrawerOpen}
          onClose={() => setIsCfaDetailsDrawerOpen(false)}
          locationId={distributorDetails.id}
        />
      )}

      <EditInvoiceFooterModal
        open={isFooterEditModalOpen}
        onClose={() => {
          setIsFooterEditModalOpen(false);
          setEditingField(null);
        }}
        initialData={{
          freight_charges: invoiceObj?.freight_charges,
          discount_amount: invoiceObj?.discount_amount,
          gst_amount: invoiceObj?.gst_amount,
          total_quantity: invoiceObj?.total_quantity,
        }}
        editingField={editingField}
        onSave={handleFooterSave}
        isLoading={isUpdating}
      />
    </div>
  );
};
