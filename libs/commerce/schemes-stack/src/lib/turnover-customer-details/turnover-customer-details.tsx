import React, { useMemo, useCallback } from 'react';
import './turnover-customer-details.scss';

import {
  AllInclusiveTable,
  CFA_COMMERCE_APP_ROUTES,
  EmptyViewNew,
  PRINCIPAL_COMMERCE_ROUTES_VARIABLES,
  SHARED_PNGS,
  SHARED_SVGS,
} from '@zonofi/shared';
import {
  CustomHeader,
  AppliedSmartFilterView,
} from '@zonofi/seller-design-system';
import { GetString, KebabMenu } from '@zonofi/zo-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  SiftScreenEnum,
  ListInputItemOptions,
  clearSearch,
  dispatch,
  getSchemeType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';

import {
  TurnOverCustomerInvoice,
  TurnOverCustomerInvoiceStatus,
  TurnOverCustomerScheme,
  TurnOverCustomerSchemeStatus,
  useTurnoverCustomerDetails,
} from './hooks/use-turnover-customer-details';
import { TurnOverInvoiceValidationStatus } from '../turnover-pending-invoices/hooks/use-turnover-pending-invoices';
import { turnoverCustomerSchemesConfig } from './configs/turnover-customer-schemes';
import { turnoverCustomerInvoicesConfig } from './configs/turnover-customer-invoices';
import { isEmpty } from 'lodash';
import { SlabProgress } from '@zonofi/commerce-common';
import { useNavigate } from 'react-router-dom';

const getSchemeStatusTagClass = (status: TurnOverCustomerSchemeStatus) => {
  switch (status) {
    case 'Active':
      return 'turnover-customer-details-scheme-status turnover-customer-details-scheme-status--active';
    case 'Expired':
      return 'turnover-customer-details-scheme-status turnover-customer-details-scheme-status--expired';
    case 'Upcoming':
    default:
      return 'turnover-customer-details-scheme-status turnover-customer-details-scheme-status--upcoming';
  }
};

const getInvoiceStatusTagClass = (status: TurnOverCustomerInvoiceStatus) => {
  switch (status) {
    case 'APPROVED':
      return 'turnover-customer-details-invoice-status turnover-customer-details-invoice-status--approved';
    case 'REJECTED':
      return 'turnover-customer-details-invoice-status turnover-customer-details-invoice-status--rejected';
    case 'DUPLICATE':
      return 'turnover-customer-details-invoice-status turnover-customer-details-invoice-status--duplicate';
    case 'PENDING':
    default:
      return 'turnover-customer-details-invoice-status turnover-customer-details-invoice-status--pending';
  }
};

const getValidationStatusClass = (
  validationStatus: TurnOverInvoiceValidationStatus | null
) => {
  if (!validationStatus) {
    return 'turnover-pending-invoices-status turnover-pending-invoices-status--info';
  }
  switch (validationStatus) {
    case 'Successful':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--success approved-chip';
    case 'Parsing Failed':
    case 'Distributor Not Found':
    case 'Buyer Not Found':
    case 'Invoice Data Incomplete':
    case 'Products Unmapped':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--danger';
    case 'Duplicate Invoice':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--info';
    case 'Partially Mapped':
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--warning';
    case 'Parsing the invoice':
    default:
      return 'turnover-pending-invoices-status turnover-pending-invoices-status--info';
  }
};

const getSlabRingClass = (
  slabName: TurnOverCustomerScheme['slab']['slabName']
) => {
  if (slabName === 'Slab 2')
    return 'turnover-customer-details-slab-ring--slab2';
  if (slabName === 'Slab 3')
    return 'turnover-customer-details-slab-ring--slab3';
  return 'turnover-customer-details-slab-ring--slab1';
};

export const TurnoverCustomerDetails: React.FC = () => {
  const navigate = useNavigate();
  const schemeType = useAppSelector(getSchemeType);
  const {
    customerSummaryDetails,
    selectedTab,
    handleTabChange,
    handleViewScheme,
    invoiceFilter,
    setInvoiceFilter,
    openCalender,
    setOpenCalender,
    dateRange,
    setDateRange,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    pageNo,
    setPageNo,
    pageSize,
    onSelectPageSize,
    totalCount,
    lastPage,
    startRecord,
    endRecord,
    paginatedList,
    handleKeyEnter,
    onClearSearch,
    slabNames,
  } = useTurnoverCustomerDetails();

  const columns = useReactTableCell(
    (selectedTab === 'schemes'
      ? (turnoverCustomerSchemesConfig as any)
      : (turnoverCustomerInvoicesConfig as any)) as any,
    setSortBy,
    sortDirection,
    (dir: string) => setSortDirection(dir),
    SHARED_SVGS.SortIcon
  );

  // Memoized table data functions for better performance
  const getSchemesTableData = useCallback(
    (schemes: TurnOverCustomerScheme[]) => {
      return schemes.map((scheme) => {
        const slabTarget = scheme.slab.slabTargetAmount || 1;
        const progress = Math.min(
          100,
          Math.round((scheme.contributionAmount / slabTarget) * 100)
        );

        const remainingAmount = Math.max(
          0,
          slabTarget - scheme.contributionAmount
        );

        const currentSlabName = scheme.slab.slabName || 'Current Slab';
        const nextSlabName = 'Next Slab';

        return {
          id: scheme.id,
          schemeNameCode: (
            <div className="turnover-customer-details-scheme-name">
              <GetString
                text={scheme.schemeName}
                fontSize="14px"
                fontColor="#32A7E8"
              />
              <GetString
                text={scheme.schemeCode}
                fontSize="12px"
                fontColor="#8C8C8C"
              />
            </div>
          ),
          schemeValidity: (
            <div className="turnover-customer-details-scheme-validity">
              <GetString text={scheme.startDate} fontSize="14px" />
              <GetString
                text={`to ${scheme.endDate} ${scheme.durationLabel}`}
                fontSize="12px"
                fontColor="#8C8C8C"
              />
            </div>
          ),
          status: (
            <span className={getSchemeStatusTagClass(scheme.status)}>
              <span
                className="primary-font-regular"
                style={{ fontSize: '12px' }}
              >
                {scheme.status}
              </span>
            </span>
          ),
          totalInvoices: String(scheme.totalInvoices),
          totalInvoicesAmount: getFormattedAmount(scheme.totalInvoicesAmount),
          contributionSKUs: String(scheme.contributionSKUs),
          contributionAmount: getFormattedAmount(scheme.contributionAmount),
          slab: (
            <SlabProgress
              sourceName={'S1'}
              destName={'S2'}
              progress={progress}
              tooltipContent={
                <div style={{ padding: '8px' }}>
                  <p
                    className="primary-font-regular"
                    style={{ fontWeight: 500, marginBottom: 0.5 }}
                  >
                    {currentSlabName}{' '}
                    {progress === 100 ? 'Completed' : 'In Progress'}
                  </p>
                  {remainingAmount > 0 ? (
                    <p
                      className="primary-font-semibold"
                      style={{ marginBottom: 0.5 }}
                    >
                      Achieve {getFormattedAmount(remainingAmount)} to reach{' '}
                      {nextSlabName}
                    </p>
                  ) : (
                    <p
                      className="primary-font-semiboold"
                      style={{ marginBottom: 0.5 }}
                    >
                      Target achieved! 🎉
                    </p>
                  )}
                  <p
                    className="primary-font-bold"
                    style={{ fontWeight: 600, marginBottom: 0.5 }}
                  >
                    Current: {getFormattedAmount(scheme.contributionAmount)}
                  </p>
                </div>
              }
            />
          ),
          contributionAmount:
            schemeType === 'POINTS'
              ? scheme.contributionAmount?.toString() || '0'
              : getFormattedAmount(scheme.contributionAmount),
          action: (
            <button
              type="button"
              className="turnover-customer-details-action-link"
              onClick={() => handleViewScheme(scheme.id)}
            >
              <GetString
                text={scheme.actionLabel}
                fontSize="14px"
                fontStyle="semibold"
                fontColor="#32A7E8"
              />
            </button>
          ),
        };
      });
    },
    [handleViewScheme]
  );

  const getInvoicesTableData = useCallback(
    (invoices: TurnOverCustomerInvoice[]) => {
      return invoices.map((inv) => {
        const isExpired = inv.appliedScheme.status === 'Expired';
        const miniTagClass = isExpired
          ? 'turnover-customer-details-mini-tag turnover-customer-details-mini-tag--expired'
          : 'turnover-customer-details-mini-tag turnover-customer-details-mini-tag--active';

        const schemeName = inv.appliedScheme.schemeName?.trim() || '-';
        const schemeCode = inv.appliedScheme.schemeCode?.trim() || '-';
        const hasValidScheme =
          schemeName !== '-' && schemeCode !== '-' && inv.appliedScheme.status;

        return {
          id: inv.id,
          invoiceNumber: (
            <div>
              <button
                type="button"
                className="turnover-pending-invoices-invoice-link"
                onClick={() => {
                  navigate(
                    `${PRINCIPAL_COMMERCE_ROUTES_VARIABLES.TURNOVER_SCHEMES_INVOICE_DETAILS(
                      inv.id
                    )}?fromCustomer=${customerSummaryDetails.customerCode}`
                  );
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
          status: (
            <span className={getInvoiceStatusTagClass(inv.status)}>
              <span
                className="primary-font-regular"
                style={{ fontSize: '12px' }}
              >
                {inv.status}
              </span>
            </span>
          ),
          validationStatus: (
            <span className={getValidationStatusClass(inv.validationStatus)}>
              <GetString text={inv.validationStatus || '-'} fontSize="12px" />
            </span>
          ),
          appliedScheme: (
            <div className="turnover-customer-details-applied-scheme">
              <div className="turnover-customer-details-applied-scheme-content">
                <div className="turnover-customer-details-applied-scheme-row">
                  <GetString
                    text={schemeName}
                    fontSize="14px"
                    fontColor="#595959"
                  />
                  {hasValidScheme && (
                    <span className={miniTagClass}>
                      {inv.appliedScheme.status}
                    </span>
                  )}
                </div>
                <div className="turnover-customer-details-applied-scheme-row">
                  <GetString
                    text={schemeCode}
                    fontSize="12px"
                    fontColor="#8C8C8C"
                  />
                </div>
              </div>
            </div>
          ),
          invoiceSKUs: String(inv.invoiceSKUs),
          invoiceAmount: getFormattedAmount(inv.invoiceAmount),
          contributionSKUs: String(inv.contributionSKUs),
          contributionAmount:
            schemeType === 'POINTS'
              ? inv.contributionAmount?.toString() || '0'
              : getFormattedAmount(inv.contributionAmount),
          submittedBy: (
            <div className="turnover-customer-details-submitted-by">
              <GetString text={inv.submittedBy.name} fontSize="14px" />
              <GetString
                text={inv.submittedBy.date}
                fontSize="12px"
                fontColor="#8C8C8C"
              />
            </div>
          ),
        };
      });
    },
    []
  );

  // Memoize table data to avoid unnecessary recalculations
  const tableData = useMemo(() => {
    if (selectedTab === 'schemes') {
      return getSchemesTableData(paginatedList as TurnOverCustomerScheme[]);
    }
    return getInvoicesTableData(paginatedList as TurnOverCustomerInvoice[]);
  }, [selectedTab, paginatedList, getSchemesTableData, getInvoicesTableData]);

  // Memoize header heading to avoid string concatenation on every render
  const headerHeading = useMemo(
    () =>
      selectedTab === 'schemes'
        ? `Applied Schemes(${customerSummaryDetails.kpis.totalSchemes})`
        : '',
    [selectedTab, customerSummaryDetails.kpis.totalSchemes]
  );

  const handleBack = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_CUSTOMERS);
    dispatch(clearSearch());
  };

  return (
    <div className="turnover-customer-details">
      <div className="turnover-customer-details-header">
        <div className="turnover-customer-details-header-left">
          <button
            type="button"
            className="turnover-customer-details-back-btn"
            onClick={handleBack}
          >
            <img
              src={SHARED_SVGS.LeftArrow}
              className="turnover-customer-details-back-icon"
              alt=""
            />
          </button>

          <div className="turnover-customer-details-header-title">
            <div className="turnover-customer-details-title-row">
              <GetString
                text={customerSummaryDetails.customerName}
                fontSize="18px"
                fontStyle="semibold"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="turnover-customer-details-summary-card">
        <div className="turnover-customer-details-kpi-row">
          <div className="turnover-customer-details-kpi">
            <GetString
              text="Total Schemes"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={String(customerSummaryDetails.kpis.totalSchemes)}
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-customer-details-kpi">
            <GetString
              text="Total Invoices"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={String(customerSummaryDetails.kpis.totalInvoices)}
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-customer-details-kpi">
            <GetString
              text="Total Invoices Amount"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={getFormattedAmount(
                customerSummaryDetails.kpis.totalInvoicesAmount
              )}
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-customer-details-kpi">
            <GetString
              text="Our Products Amount"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={
                schemeType === 'POINTS'
                  ? customerSummaryDetails.kpis.ourProductsAmount?.toString() ||
                    '0'
                  : getFormattedAmount(
                      customerSummaryDetails.kpis.ourProductsAmount
                    )
              }
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-customer-details-kpi">
            <GetString
              text="Contribution SKUs"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={String(customerSummaryDetails.kpis.contributionSKUs)}
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-customer-details-kpi">
            <GetString
              text="Contribution"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={
                schemeType === 'POINTS'
                  ? customerSummaryDetails.kpis.contributionAmount?.toString() ||
                    '0'
                  : getFormattedAmount(
                      customerSummaryDetails.kpis.contributionAmount
                    )
              }
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          {customerSummaryDetails.slab && (
            <div className="turnover-customer-details-kpi">
              <GetString
                text="Slab Progress"
                fontSize="12px"
                fontStyle="regular"
                fontColor="#8C8C8C"
              />
              <div className="turnover-customer-details-slab-progress">
                <SlabProgress
                  sourceName={slabNames.currentSlab}
                  destName={slabNames.nextSlab}
                  progress={Math.min(
                    100,
                    Math.round(
                      (customerSummaryDetails.kpis.contributionAmount /
                        (customerSummaryDetails.slab.slabTargetAmount || 1)) *
                        100
                    )
                  )}
                  tooltipContent={
                    <div style={{ padding: '8px' }}>
                      <span
                        className="primary-font-regular"
                        style={{ fontWeight: 500, marginBottom: 8 }}
                      >
                        {customerSummaryDetails.slab.slabName}{' '}
                        {Math.min(
                          100,
                          Math.round(
                            (customerSummaryDetails.kpis.contributionAmount /
                              (customerSummaryDetails.slab.slabTargetAmount ||
                                1)) *
                              100
                          )
                        ) === 100
                          ? 'Completed'
                          : 'In Progress'}
                      </span>
                      {customerSummaryDetails.slab.slabTargetAmount >
                      customerSummaryDetails.kpis.contributionAmount ? (
                        <span
                          className="primary-font-semibold"
                          style={{ marginBottom: 8 }}
                        >
                          Achieve{' '}
                          {schemeType === 'POINTS'
                            ? (
                                customerSummaryDetails.slab.slabTargetAmount -
                                customerSummaryDetails.kpis.contributionAmount
                              )?.toString() || '0'
                            : getFormattedAmount(
                                customerSummaryDetails.slab.slabTargetAmount -
                                  customerSummaryDetails.kpis.contributionAmount
                              )}{' '}
                          to reach {slabNames.nextSlab}
                        </span>
                      ) : (
                        <span
                          className="primary-font-semiboold"
                          style={{ marginBottom: 8 }}
                        >
                          Target achieved! 🎉
                        </span>
                      )}
                      <span
                        className="primary-font-bold"
                        style={{ fontWeight: 600, marginBottom: 8 }}
                      >
                        Current:{' '}
                        {schemeType === 'POINTS'
                          ? customerSummaryDetails.kpis.contributionAmount?.toString() ||
                            '0'
                          : getFormattedAmount(
                              customerSummaryDetails.kpis.contributionAmount
                            )}
                      </span>
                    </div>
                  }
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="turnover-customer-details-tabs-row">
        <button
          type="button"
          className={`turnover-customer-details-tab ${
            selectedTab === 'schemes'
              ? 'turnover-customer-details-tab--active'
              : ''
          }`}
          onClick={() => handleTabChange('schemes')}
        >
          <GetString text="Schemes" fontSize="14px" fontStyle="semibold" />
        </button>
        <button
          type="button"
          className={`turnover-customer-details-tab ${
            selectedTab === 'invoices'
              ? 'turnover-customer-details-tab--active'
              : ''
          }`}
          onClick={() => handleTabChange('invoices')}
        >
          <GetString text="Invoices" fontSize="14px" fontStyle="semibold" />
        </button>
      </div>

      <div className="turnover-customer-details-table-card">
        <div className="turnover-customer-details-table-header">
          <CustomHeader
            left={selectedTab === 'schemes' ? ['heading'] : ['other']}
            right={['search', 'filter', 'calendar', 'break', 'pagination']}
            heading={{
              text: headerHeading,
              fontSize: 14,
            }}
            extraJSXElements={
              selectedTab === 'invoices'
                ? [
                    <div
                      key="invoice-filters"
                      className="turnover-customer-details-invoice-filters"
                    >
                      <button
                        type="button"
                        className={`turnover-customer-details-chip ${
                          invoiceFilter === 'all'
                            ? 'turnover-customer-details-chip--active'
                            : ''
                        }`}
                        onClick={() => setInvoiceFilter('all')}
                      >
                        <GetString
                          text="All"
                          fontSize="14px"
                          fontStyle="semibold"
                        />
                      </button>
                      <button
                        type="button"
                        className={`turnover-customer-details-chip ${
                          invoiceFilter === 'pending'
                            ? 'turnover-customer-details-chip--active'
                            : ''
                        }`}
                        onClick={() => setInvoiceFilter('pending')}
                      >
                        <GetString
                          text="Pending Invoices"
                          fontSize="14px"
                          fontStyle="semibold"
                        />
                      </button>
                      <button
                        type="button"
                        className={`turnover-customer-details-chip ${
                          invoiceFilter === 'approved'
                            ? 'turnover-customer-details-chip--active'
                            : ''
                        }`}
                        onClick={() => setInvoiceFilter('approved')}
                      >
                        <GetString
                          text="Approved"
                          fontSize="14px"
                          fontStyle="semibold"
                        />
                      </button>
                      <button
                        type="button"
                        className={`turnover-customer-details-chip ${
                          invoiceFilter === 'rejected'
                            ? 'turnover-customer-details-chip--active'
                            : ''
                        }`}
                        onClick={() => setInvoiceFilter('rejected')}
                      >
                        <GetString
                          text="Rejected"
                          fontSize="14px"
                          fontStyle="semibold"
                        />
                      </button>
                    </div>,
                  ]
                : []
            }
            search={{
              handleKeyEnter: handleKeyEnter,
              renderSearchCard: () => <div />,
              onCancelSearch: onClearSearch,
              searchData: [],
              showSearchCard: false,
              isLoading: false,
              showEnterIcon: true,
              placeholderText:
                selectedTab === 'schemes'
                  ? 'Search by Scheme Name'
                  : 'Search by Invoice Number',
              searchActiveScreen:
                selectedTab === 'schemes'
                  ? 'turnover-customer-details-schemes'
                  : 'turnover-customer-details-invoices',
            }}
            SiftScreenType={SiftScreenEnum.TURNOVER_CUSTOMER_DETAILS}
            filter={{
              listInputItemOptions:
                selectedTab === 'schemes'
                  ? [ListInputItemOptions.schemeActiveStatus]
                  : [
                      ListInputItemOptions.turnoverInvoiceStatus,
                      ListInputItemOptions.turnoverInvoiceValidationStatus,
                      ListInputItemOptions.turnoverCustomerAppliedScheme,
                    ],
            }}
            calendar={{
              dateSelectionRange: {
                startDate: dateRange.startDate,
                endDate: dateRange.endDate,
              },
              setDateSelectionRange: (val) => setDateRange(val),
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            pagination={{
              startRecord,
              endRecord,
              totalRecords: totalCount,
              setPageNo: setPageNo,
              pageNo,
              lastPage,
              setPageSize: onSelectPageSize,
              pageSize,
            }}
            customHeaderStyles={{
              paddingLeft: 0,
              paddingRight: 0,
            }}
          />
          <AppliedSmartFilterView />
        </div>

        <div className="turnover-customer-details-table-wrapper">
          {isEmpty(tableData) ? (
            selectedTab === 'invoices' ? (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoInvoicesImage}
                text={'No Invoices Available to Show'}
              />
            ) : (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoSchemesImage}
                text={'No Schemes Available to Show'}
              />
            )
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
              wrapperClassName="fixActionColumn turnover-customer-details-table"
            />
          )}
        </div>
      </div>
    </div>
  );
};
