import React, { useMemo, useCallback } from 'react';
import './turnover-pending-invoices.scss';

import {
  AllInclusiveTable,
  Avatar,
  CFA_COMMERCE_APP_ROUTES,
  CFA_COMMERCE_ROUTES_VARIABLES,
  EmptyViewNew,
  PRINCIPAL_COMMERCE_ROUTES_VARIABLES,
  SHARED_PNGS,
  SHARED_SVGS,
} from '@zonofi/shared';
import { SecondarySchemeInvoiceApprovedModal } from '../turnover-invoice-details/components';
import {
  CustomHeader,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';
import { AvatarSizeVariants, GetString, ZoAvatar } from '@zonofi/zo-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  SiftScreenEnum,
  ListInputItemOptions,
  ColumnKey,
  clearSearch,
  getSchemeType,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import {
  useAppSelector,
  dispatch,
  updateColumnToggleState,
  getConfigByTableKey,
  getTurnoverInvoiceSuccessModal,
  updateTurnoverInvoiceSuccessModal,
} from '@zonofi/seller-rtk-store';

import { TurnoverChipFilters } from '../turnover-chip-filters/turnover-chip-filters';
import { turnOverPendingConfig } from './configs/turnover-pending-invoices';
import {
  TurnOverPendingInvoiceListItem,
  TurnOverInvoiceStatus,
  TurnOverInvoiceValidationStatus,
  useTurnoverPendingInvoices,
} from './hooks/use-turnover-pending-invoices';
import { getValidationStatusClass } from '../constants/turnover-validation-status';

type ChipFilterType = 'pending-invoices' | 'invoices' | 'schemes' | 'customers';

interface TurnoverPendingInvoicesProps {
  selectedFilter: ChipFilterType;
  onFilterChange: (filter: ChipFilterType) => void;
}

const getInvoiceStatusClass = (status: TurnOverInvoiceStatus) => {
  switch (status) {
    case 'Pending':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--warning';
    case 'Approved':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--success approved-chip';
    case 'Rejected':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--danger';
    default:
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--warning';
  }
};

export const TurnoverPendingInvoices: React.FC<
  TurnoverPendingInvoicesProps
> = ({ selectedFilter, onFilterChange }) => {
  const {
    invoices,
    handleKeyEnter,
    onClearSearch,
    pageNo,
    pageSize,
    setPageNo,
    onSelectPageSize,
    totalCount,
    startRecord,
    endRecord,
    navigate,
    isLoading,
    dateSelectionRange,
    setDateSelectionRange,
    openCalender,
    setOpenCalender,
  } = useTurnoverPendingInvoices({ statusFilter: ['Pending'] });

  const successModal = useAppSelector(getTurnoverInvoiceSuccessModal);

  // Get table config from Redux for column visibility state
  const tableConfig = useAppSelector(
    getConfigByTableKey('turnoverInvoiceDetailsConfig')
  );

  // Extract available columns from config (non-additional columns)
  const availableColumns = useMemo(() => {
    return Object.entries(turnOverPendingConfig)
      .filter(([key, config]) => !config.isAdditional)
      .map(([key, config]) => ({
        id: key as ColumnKey,
        name: config.name || key,
        isVisible: tableConfig?.[key]?.isVisible ?? config.isVisible !== false,
      }));
  }, [tableConfig]);

  // Extract additional columns from config
  const additionalColumns = useMemo(() => {
    return Object.keys(turnOverPendingConfig)
      .filter((key) => turnOverPendingConfig[key].isAdditional)
      .map((filteredKey) => ({
        ...turnOverPendingConfig[filteredKey],
        id: filteredKey as ColumnKey,
        key: filteredKey as ColumnKey,
        isVisible: tableConfig?.[filteredKey]?.isVisible ?? false,
      }));
  }, [tableConfig]);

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

  const schemeType = useAppSelector(getSchemeType);

  const toCapitalized = (text = '') =>
    text?.toLowerCase().replace(/\b\w/g, (char) => char?.toUpperCase());

  // Filter config based on column visibility (including additional columns)
  const filteredColumnConfig = useMemo(() => {
    const filtered: Record<string, any> = {};

    // Add regular columns
    Object.entries(turnOverPendingConfig).forEach(([key, config]) => {
      if (!config.isAdditional) {
        const isVisible =
          tableConfig?.[key]?.isVisible ?? config.isVisible !== false;
        if (isVisible) {
          filtered[key] = config;
        }
      }
    });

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
  const [isAddSchemeHovered, setIsAddSchemeHovered] = React.useState(false);

  const AddSchemeButton = () => (
    <div
      onMouseEnter={() => setIsAddSchemeHovered(true)}
      onMouseLeave={() => setIsAddSchemeHovered(false)}
      onClick={() => navigate(CFA_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME)}
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        padding: '5px 15px',
        margin: '4px 2px',
        height: '38px',
        boxSizing: 'border-box',
        cursor: 'pointer',
        borderRadius: 4,
        backgroundColor: '#EBF6FD',
        background: '#EBF6FD',
        border: '1px solid',
        borderColor: isAddSchemeHovered ? 'rgb(51, 167, 232)' : 'transparent',
      }}
    >
      <SHARED_SVGS.AddCircleUnfilled color="#33a7e8" />
      <span
        style={{
          color: '#33A7E8',
          fontSize: 16,
        }}
        className="primary-font-semibold"
      >
        Add Scheme
      </span>
    </div>
  );

  const tableData = useMemo(() => {
    return invoices.map((inv: TurnOverPendingInvoiceListItem) => {
      return {
        id: inv.id,
        invoiceNumber: (
          <div className="turnover-pending-invoices-invoice-cell">
            <button
              type="button"
              className="turnover-pending-invoices-invoice-link"
              onClick={() => {
                navigate(
                  PRINCIPAL_COMMERCE_ROUTES_VARIABLES.TURNOVER_SCHEMES_INVOICE_DETAILS(
                    inv.id
                  )
                );
                dispatch(clearSearch());
              }}
            >
              <GetString
                text={inv.invoiceNumber}
                fontSize="14px"
                fontColor="#32A7E8"
              />
            </button>
            <GetString
              text={inv.invoiceDate}
              fontSize="12px"
              fontColor="#8C8C8C"
            />
          </div>
        ),
        submittedBy: (
          <div className="turnover-pending-invoices-submitted-cell">
            <GetString text={inv.submittedByName} fontSize="14px" />
            <GetString
              text={inv.submittedOn}
              fontSize="12px"
              fontColor="#8C8C8C"
            />
          </div>
        ),
        status: (
          <span className={getInvoiceStatusClass(inv.status)}>
            <GetString text={inv.status} fontSize="12px" />
          </span>
        ),
        validationStatus: (
          <div className="turnover-pending-invoices-validation-status-cell">
            {inv.validationStatuses.length === 0 ? (
              <span
                className={getValidationStatusClass(
                  inv.validationStatus || 'Successful'
                )}
              >
                <GetString
                  text={inv.validationStatus || 'Successful'}
                  fontSize="12px"
                />
              </span>
            ) : (
              <>
                <span
                  className={getValidationStatusClass(
                    inv.validationStatuses[0]
                  )}
                >
                  <GetString text={inv.validationStatuses[0]} fontSize="12px" />
                </span>
                {inv.validationStatuses.length > 1 && (
                  <span
                    className="turnover-pending-invoices-validation-status-more"
                    title={inv.validationStatuses.slice(1).join(', ')}
                  >
                    +{inv.validationStatuses.length - 1}
                  </span>
                )}
              </>
            )}
          </div>
        ),
        distributorCfa: (
          <div className="turnover-pending-invoices-name-cell">
            {/* <Avatar size={32} title={inv.distributorName} cfa={true} /> */}
            <ZoAvatar
              title={inv.distributorName}
              shape="round"
              variant={AvatarSizeVariants.LARGE}
            />
            <div className="turnover-pending-invoices-name-cell-text">
              <GetString
                // text={inv.distributorName}
                text={toCapitalized(inv?.distributorName || '')}
                fontSize="14px"
                fontColor="#595959"
                fontStyle="semibold"
              />
              {/* <GetString
                text={inv.distributorContactName}
                fontSize="12px"
                fontStyle="regular"
                fontColor="#8C8C8C"
              /> */}
            </div>
          </div>
        ),
        // buyerName: inv.buyerName,
        buyerName: toCapitalized(inv?.buyerName || ''),
        invoiceSkus: String(inv.invoiceSkus),
        invoiceAmount: getFormattedAmount(inv?.invoiceAmount || 0),
        taxableValue:
          inv.taxableValue !== null
            ? getFormattedAmount(inv.taxableValue)
            : '-',
        gst_percentage:
          inv.gst_percentage !== null ? `${inv.gst_percentage}%` : '-',
        gst_amount:
          inv.gst_amount !== null ? getFormattedAmount(inv.gst_amount) : '-',
        discount:
          inv.discount !== null ? getFormattedAmount(inv.discount) : '-',
        secondary_discount:
          inv.secondary_discount !== null
            ? getFormattedAmount(inv.secondary_discount)
            : '-',
        cumulative_discount:
          inv.cumulative_discount !== null
            ? getFormattedAmount(inv.cumulative_discount)
            : '-',
        discount_amount:
          inv.discount_amount !== null
            ? getFormattedAmount(inv.discount_amount)
            : '-',
        cess: inv.cess !== null ? String(inv.cess) : '-',
        approved_rejected_by: inv.approved_rejected_by || '-',
        contributionSkus: inv.contributionSkus || '-',
        contributionAmount:
          schemeType === 'POINTS'
            ? inv.contributionAmount?.toString() || '-'
            : getFormattedAmount(inv.contributionAmount) || '-',
      };
    });
  }, [invoices, navigate]);

  return (
    <div className="turnover-pending-invoices">
      <div className="turnover-pending-invoices-table-card">
        <div className="turnover-pending-invoices-table-header">
          <CustomHeader
            left={['other']}
            right={[
              'search',
              'filter',
              'columns',
              'calendar',
              'break',
              'customComponent',
              'break',
              'pagination',
            ]}
            pagination={{
              startRecord,
              endRecord,
              totalRecords: totalCount,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(totalCount / pageSize),
              setPageSize: onSelectPageSize,
              pageSize,
            }}
            filter={{
              listInputItemOptions:
                selectedFilter === 'pending-invoices'
                  ? [
                      ListInputItemOptions.turnoverInvoiceValidationStatus,
                      ListInputItemOptions.turnoverInvoiceSeller,
                      ListInputItemOptions.turnoverInvoiceBuyer,
                    ]
                  : [
                      ListInputItemOptions.turnoverInvoiceStatus,
                      ListInputItemOptions.turnoverInvoiceValidationStatus,
                      ListInputItemOptions.turnoverInvoiceSeller,
                      ListInputItemOptions.turnoverInvoiceBuyer,
                    ],
              showInvoiceDateFilter: true,
            }}
            columnsFilter={{
              columns: additionalColumns,
              setColumns: handleSetColumns,
            }}
            customComponents={[<AddSchemeButton key="add-scheme" />]}
            extraJSXElements={[
              <TurnoverChipFilters
                key="chip-filters"
                selectedFilter={selectedFilter}
                onFilterChange={onFilterChange}
              />,
            ]}
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: setDateSelectionRange,
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: () => <div />,
              onCancelSearch: onClearSearch,
              searchData: [],
              showSearchCard: false,
              isLoading: isLoading,
              showEnterIcon: true,
              placeholderText: 'Search by Invoice, Buyer, Distributor',
            }}
            SiftScreenType={SiftScreenEnum.TURNOVER_PENDING_INVOICES}
            customHeaderStyles={{
              paddingLeft: 0,
              paddingRight: 0,
            }}
          />
          <AppliedSmartFilterView />
        </div>

        <div className="turnover-pending-invoices-table-wrapper">
          {isLoading ? (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                minHeight: '400px',
                padding: '40px 16px',
              }}
            >
              <span>Loading invoices...</span>
            </div>
          ) : invoices.length === 0 ? (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoInvoicesImage}
              text={'No Invoices Available to Show'}
            />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={tableData || []}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
                fontColor: '#595959',
              }}
              wrapperClassName="turnover-pending-invoices-table"
            />
          )}
        </div>
      </div>
      <SecondarySchemeInvoiceApprovedModal
        open={successModal.isOpen}
        onClose={() => {
          dispatch(
            updateTurnoverInvoiceSuccessModal({
              isOpen: false,
              invoiceNumber: undefined,
              contributionValue: undefined,
              status: undefined,
              rejectionReason: undefined,
            })
          );
        }}
        invoiceNumber={successModal.invoiceNumber || '-'}
        contributionValue={successModal.contributionValue}
        rejectionReason={successModal.rejectionReason}
        status={successModal.status}
        onNextInvoice={() => {
          dispatch(
            updateTurnoverInvoiceSuccessModal({
              isOpen: false,
              invoiceNumber: undefined,
              contributionValue: undefined,
              status: undefined,
              rejectionReason: undefined,
            })
          );

          // Navigate to first invoice from the already loaded invoices list
          if (invoices.length > 0 && invoices[0]?.id) {
            navigate(
              PRINCIPAL_COMMERCE_ROUTES_VARIABLES.TURNOVER_SCHEMES_INVOICE_DETAILS(
                invoices[0].id
              )
            );
          }
        }}
      />
    </div>
  );
};
