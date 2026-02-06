import React, { useState } from 'react';
import './turnover-scheme-details.scss';

import {
  AllInclusiveTable,
  Avatar,
  SHARED_SVGS,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_PNGS,
  EmptyViewNew,
  PRINCIPAL_COMMERCE_ROUTES_VARIABLES,
} from '@zonofi/shared';
import {
  CustomHeader,
  AppliedSmartFilterView,
  MultiToast,
} from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import {
  SiftScreenEnum,
  useAppSelector,
  getWorkspaceId,
  dispatch,
  updateActionToastData,
  MultiToastType,
  ListInputItemOptions,
  clearSearch,
  getActionToastData,
  updateActionToastDataVisibility,
  getSchemeType,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import { useNavigate } from 'react-router-dom';
import { useDeleteTurnoverSchemeMutation } from '@zonofi/graph-ql-store';
import { Dialog, Button, Typography } from '@mui/material';
import { TurnoverSchemeDetailsHeader } from './turnover-scheme-details-header';
import {
  useTurnoverSchemeDetails,
  TurnOverSchemeCustomer,
  TurnOverSchemeInvoice,
  TurnOverSchemeInvoiceStatus,
} from './hooks/use-turnover-scheme-details';
import { TurnoverSchemeDetailsDrawer } from '../turnover-scheme-details-drawer/turnover-scheme-details-drawer';
import { getValidationStatusClass } from '../constants/turnover-validation-status';
import { SlabProgress } from '@zonofi/commerce-common';

const getStatusTagClass = (status: TurnOverSchemeInvoiceStatus) => {
  switch (status) {
    case 'APPROVED':
      return 'turnover-scheme-details-invoice-status turnover-scheme-details-invoice-status--approved';
    case 'REJECTED':
      return 'turnover-scheme-details-invoice-status turnover-scheme-details-invoice-status--rejected';
    case 'Pending (Duplicate)':
      return 'turnover-scheme-details-invoice-status turnover-scheme-details-invoice-status--pending-duplicate';
    case 'PENDING':
    default:
      return 'turnover-scheme-details-invoice-status turnover-scheme-details-invoice-status--pending';
  }
};

const getCustomerSlabRingClass = (slabName: string) => {
  if (slabName === 'Slab 2') return 'turnover-scheme-details-slab-ring--slab2';
  if (slabName === 'Slab 3') return 'turnover-scheme-details-slab-ring--slab3';
  return 'turnover-scheme-details-slab-ring--slab1';
};

export const TurnoverSchemeDetails: React.FC = () => {
  const SHOW_EMPTY_STATE = false;

  const actionToastData = useAppSelector(getActionToastData);
  const schemeType = useAppSelector(getSchemeType);

  const {
    turnOverSchemeSummaryDetails,
    turnOverSchemeCustomers,
    turnOverSchemeInvoices,
    isLoading,
    schemeId,
    selectedTab,
    handleTabChange,
    invoiceFilter,
    setInvoiceFilter,
    openCalender,
    setOpenCalender,
    dateRange,
    setDateRange,
    pageNo,
    pageSize,
    setPageNo,
    onSelectPageSize,
    totalCount,
    lastPage,
    startRecord,
    endRecord,
    paginatedList,
    columns,
    handleKeyEnter,
    onClearSearch,
    handleCustomerView,
  } = useTurnoverSchemeDetails(schemeType);
  const [isSchemeDetailsDrawerOpen, setIsSchemeDetailsDrawerOpen] =
    useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [deleteTurnoverScheme, { isLoading: isDeleting }] =
    useDeleteTurnoverSchemeMutation();

  const handleEdit = (id?: number | string) => {
    if (id) {
      navigate(`${CFA_COMMERCE_APP_ROUTES.CREATE_TURNOVER_SCHEME}?edit=${id}`);
    }
  };

  const handleDeleteClick = (id?: number | string) => {
    setDeleteDialogOpen(true);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
  };

  const handleDeleteConfirm = async () => {
    if (!schemeId || !workspaceId) return;

    try {
      await deleteTurnoverScheme({
        sellerWorkspaceId: workspaceId,
        schemeId: String(schemeId),
      }).unwrap();

      dispatch(
        updateActionToastData({
          visibility: true,
          type: 'success' as MultiToastType,
          title: 'Success',
          description: 'Scheme deleted successfully',
        })
      );

      setDeleteDialogOpen(false);
      setIsSchemeDetailsDrawerOpen(false);
      // Navigate back to schemes list
      window.history.back();
    } catch (error: any) {
      dispatch(
        updateActionToastData({
          visibility: true,
          type: 'error' as MultiToastType,
          title: 'Error',
          description: error?.data?.message || 'Failed to delete scheme',
        })
      );
    }
  };

  const handleBack = () => {
    navigate(CFA_COMMERCE_APP_ROUTES.TURNOVER_SCHEMES_LIST);
    dispatch(clearSearch());
  };

  const getCustomersTableData = (customers: TurnOverSchemeCustomer[]) => {
    // Sort slabs by reachAmount to determine slab hierarchy
    const sortedSlabs = [...(turnOverSchemeSummaryDetails?.slabs || [])].sort(
      (a, b) => a.reachAmount - b.reachAmount
    );

    return customers.map((cust) => {
      const slabTarget = cust.slab.slabTargetAmount || 1;
      const progress = Math.min(
        100,
        Math.round((cust.contributionAmount / slabTarget) * 100)
      );

      const remainingAmount = Math.max(0, slabTarget - cust.contributionAmount);
      const currentSlabName = cust.slab.slabName || 'Current Slab';

      // Check if current slab is the last slab
      const currentSlabIndex = sortedSlabs.findIndex(
        (slab) => slab.slabName === cust.slab.slabName
      );
      const isLastSlab = currentSlabIndex === sortedSlabs.length - 1;

      const nextSlabName = isLastSlab ? '✓' : 'Next Slab';

      return {
        id: cust.id,
        customerName: (
          <div className="turnover-scheme-details-name-cell">
            <Avatar size={32} title={cust.customerName} cfa={true} />
            <div className="turnover-scheme-details-name-cell-text">
              <GetString
                text={cust.customerName}
                fontSize="14px"
                fontStyle="semibold"
                fontColor="#595959"
              />
              <GetString
                text={cust.contactName}
                fontSize="12px"
                fontStyle="regular"
                fontColor="#8C8C8C"
              />
            </div>
          </div>
        ),
        totalInvoices: String(cust.totalInvoices),
        invoicesAmount: getFormattedAmount(cust.invoicesAmount),
        contributionSKUs: String(cust.contributionSKUs),
        contributionAmount:
          schemeType === 'POINTS'
            ? cust.contributionAmount?.toString() || '0'
            : getFormattedAmount(cust.contributionAmount),
        slab: (
          <SlabProgress
            sourceName={'S1'}
            destName={'S2'}
            progress={progress}
            destColor={isLastSlab ? '#52c41a' : undefined}
            tooltipContent={
              <div style={{ padding: '8px' }}>
                <p
                  className="primary-font-regular"
                  style={{ fontWeight: 500, marginBottom: 0.5 }}
                >
                  {currentSlabName}{' '}
                  {progress === 100 ? 'Completed' : 'In Progress'}{' '}
                </p>
                {isLastSlab ? (
                  <Typography
                    className="primary-font-regular"
                    variant="body2"
                    sx={{ mb: 0.5 }}
                  >
                    All targets achieved!
                  </Typography>
                ) : remainingAmount > 0 ? (
                  <Typography
                    className="primary-font-regular"
                    variant="body2"
                    sx={{ mb: 0.5 }}
                  >
                    Achieve{' '}
                    {schemeType === 'POINTS'
                      ? remainingAmount?.toString() || '0'
                      : getFormattedAmount(remainingAmount)}{' '}
                    to reach {nextSlabName}
                  </Typography>
                ) : (
                  <p
                    className="primary-font-semibold"
                    style={{ marginBottom: 0.5 }}
                  >
                    Target achieved! 🎉
                  </p>
                )}
                <p
                  className="primary-font-bold"
                  style={{ fontWeight: 600, marginBottom: 0.5 }}
                >
                  Current:{' '}
                  {schemeType === 'POINTS'
                    ? cust.contributionAmount?.toString() || '0'
                    : getFormattedAmount(cust.contributionAmount)}
                </p>
              </div>
            }
          />
        ),
        action: (
          <button
            type="button"
            className="turnover-scheme-details-action-link"
            onClick={() => handleCustomerView(cust.customerName)}
          >
            <GetString
              text={cust.actionLabel}
              fontSize="14px"
              fontStyle="semibold"
              fontColor="#32A7E8"
            />
          </button>
        ),
      };
    });
  };

  const getInvoicesTableData = (invoices: TurnOverSchemeInvoice[]) => {
    return invoices.map((inv) => {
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
                  )}?type=customer_invoices&fromScheme=${schemeId}`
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
          <span className={getStatusTagClass(inv.status)}>
            <span className="primary-font-regular" style={{ fontSize: '12px' }}>
              {inv.status}
            </span>
          </span>
        ),
        validationStatus: (
          <span className={getValidationStatusClass(inv.validationStatus)}>
            <GetString text={inv.validationStatus || '-'} fontSize="12px" />
          </span>
        ),
        seller: (
          <div className="turnover-scheme-details-name-cell">
            <Avatar size={32} title={inv.seller.name} cfa={true} />
            <div className="turnover-scheme-details-name-cell-text">
              <GetString
                text={inv.seller.name}
                fontSize="14px"
                fontColor="#595959"
                fontStyle="semibold"
              />
              <GetString
                text={inv.seller.contactName}
                fontSize="12px"
                fontStyle="regular"
                fontColor="#8C8C8C"
              />
            </div>
          </div>
        ),
        buyerName: inv.buyerName,
        invoicesAmount: getFormattedAmount(inv.invoicesAmount),
        orderedSKUs: String(inv.orderedSKUs),
        contributionSKUs: String(inv.contributionSKUs),
      };
    });
  };

  const tableData =
    selectedTab === 'customers'
      ? getCustomersTableData(paginatedList as TurnOverSchemeCustomer[])
      : getInvoicesTableData(paginatedList as TurnOverSchemeInvoice[]);

  return (
    <div className="turnover-scheme-details">
      <TurnoverSchemeDetailsHeader
        summaryDetails={turnOverSchemeSummaryDetails}
        onBack={handleBack}
        onSchemeDetailsClick={() => setIsSchemeDetailsDrawerOpen(true)}
      />

      <TurnoverSchemeDetailsDrawer
        open={isSchemeDetailsDrawerOpen}
        schemeId={schemeId}
        onClose={() => setIsSchemeDetailsDrawerOpen(false)}
        onClickEdit={handleEdit}
        onClickDelete={handleDeleteClick}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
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
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <img src={SHARED_PNGS.DeleteSchemeIcon} width={80} />
          </div>
          <div
            style={{
              fontSize: '18px',
              fontFamily: 'Segoe-UI-SemiBold',
              color: '#101828',
            }}
          >
            Delete Scheme
          </div>
          <div
            style={{
              fontSize: '14px',
              fontFamily: 'Segoe-UI-VF',
              color: '#667085',
            }}
          >
            Are you sure you want to delete{' '}
            <span style={{ fontFamily: 'Segoe-UI-SemiBold' }}>
              {turnOverSchemeSummaryDetails.schemeName}
            </span>
            ? This action cannot be undone.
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
              onClick={handleDeleteCancel}
              disabled={isDeleting}
              variant="outlined"
              sx={{
                textTransform: 'none',
                color: '#667085',
                fontFamily: 'Segoe-UI-VF',
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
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
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </Dialog>

      <div className="turnover-scheme-details-summary-card">
        <div className="turnover-scheme-details-kpi-row">
          <div className="turnover-scheme-details-kpi">
            <GetString
              text="Total Customers"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={String(turnOverSchemeSummaryDetails.kpis.totalCustomers)}
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-scheme-details-kpi">
            <GetString
              text="Total Invoices"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={String(turnOverSchemeSummaryDetails.kpis.totalInvoices)}
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-scheme-details-kpi">
            <GetString
              text="Total Invoices Amount"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={getFormattedAmount(
                turnOverSchemeSummaryDetails.kpis.totalInvoicesAmount
              )}
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-scheme-details-kpi">
            <GetString
              text="Our Products Amount"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={
                schemeType === 'POINTS'
                  ? turnOverSchemeSummaryDetails.kpis.ourProductsAmount?.toString() ||
                    '0'
                  : getFormattedAmount(
                      turnOverSchemeSummaryDetails.kpis.ourProductsAmount
                    )
              }
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-scheme-details-kpi">
            <GetString
              text="Contribution SKUs"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={String(turnOverSchemeSummaryDetails.kpis.contributionSKUs)}
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
          <div className="turnover-scheme-details-kpi">
            <GetString
              text="Total Contribution"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={
                schemeType === 'POINTS'
                  ? turnOverSchemeSummaryDetails.kpis.totalContributionAmount?.toString() ||
                    '0'
                  : getFormattedAmount(
                      turnOverSchemeSummaryDetails.kpis.totalContributionAmount
                    )
              }
              fontSize="20px"
              fontStyle="semibold"
            />
          </div>
        </div>

        <div className="turnover-scheme-details-slabs-row">
          {turnOverSchemeSummaryDetails.slabs.map((slab) => (
            <div
              key={slab.slabId}
              className={`turnover-scheme-details-slab-card turnover-scheme-details-slab-card--${slab.slabId}`}
            >
              <GetString
                text={slab.slabName}
                fontSize="14px"
                fontStyle="semibold"
              />
              <div className="turnover-scheme-details-slab-desc">
                <GetString
                  text={`Reach ${
                    schemeType === 'POINTS'
                      ? slab.reachAmount?.toString() || '0'
                      : getFormattedAmount(slab.reachAmount * 100)
                  }`}
                  fontSize="14px"
                  fontStyle="regular"
                />
                <img
                  src={SHARED_SVGS.StarIconNew}
                  className="turnover-scheme-details-slab-icon"
                  alt=""
                />
                <GetString
                  text={`win ${slab.rewardTitle}`}
                  fontSize="14px"
                  fontStyle="regular"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="turnover-scheme-details-tabs-row">
        <button
          type="button"
          className={`turnover-scheme-details-tab ${
            selectedTab === 'customers'
              ? 'turnover-scheme-details-tab--active'
              : ''
          }`}
          onClick={() => handleTabChange('customers')}
        >
          <GetString text="Customers" fontSize="14px" fontStyle="semibold" />
        </button>
        <button
          type="button"
          className={`turnover-scheme-details-tab ${
            selectedTab === 'invoices'
              ? 'turnover-scheme-details-tab--active'
              : ''
          }`}
          onClick={() => handleTabChange('invoices')}
        >
          <GetString text="Invoices" fontSize="14px" fontStyle="semibold" />
        </button>
      </div>

      <div className="turnover-scheme-details-table-card">
        {SHOW_EMPTY_STATE ? (
          <EmptyViewNew
            imageUrl={
              selectedTab === 'customers'
                ? SHARED_PNGS.NoCustomersImage
                : SHARED_PNGS.NoSchemesImage
            }
            text={
              selectedTab === 'customers'
                ? 'No Customers Found'
                : 'No Schemes Found'
            }
          />
        ) : (
          <>
            <div className="turnover-scheme-details-table-header">
              <CustomHeader
                left={selectedTab === 'customers' ? ['heading'] : ['other']}
                right={['search', 'filter', 'calendar', 'break', 'pagination']}
                heading={{
                  text: selectedTab === 'customers' ? 'Customers' : '',
                  fontSize: 14,
                }}
                extraJSXElements={
                  selectedTab === 'invoices'
                    ? [
                        <div className="turnover-scheme-details-invoice-filters">
                          <button
                            type="button"
                            className={`turnover-scheme-details-chip ${
                              invoiceFilter === 'all'
                                ? 'turnover-scheme-details-chip--active'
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
                            className={`turnover-scheme-details-chip ${
                              invoiceFilter === 'pending'
                                ? 'turnover-scheme-details-chip--active'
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
                            className={`turnover-scheme-details-chip ${
                              invoiceFilter === 'approved'
                                ? 'turnover-scheme-details-chip--active'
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
                            className={`turnover-scheme-details-chip ${
                              invoiceFilter === 'rejected'
                                ? 'turnover-scheme-details-chip--active'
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
                    selectedTab === 'customers'
                      ? 'Search by Customer Name'
                      : 'Search by Invoice Number',
                  searchActiveScreen:
                    selectedTab === 'customers'
                      ? 'turnover-scheme-details-customers'
                      : 'turnover-scheme-details-invoices',
                }}
                SiftScreenType={SiftScreenEnum.TURNOVER_SCHEME_DETAILS}
                filter={{
                  listInputItemOptions:
                    selectedTab === 'customers'
                      ? [ListInputItemOptions.slab]
                      : [
                          ListInputItemOptions.cfa,
                          ListInputItemOptions.customers,
                        ],
                }}
                calendar={{
                  dateSelectionRange: {
                    startDate: dateRange.startDate,
                    endDate: dateRange.endDate,
                  },
                  setDateSelectionRange: (val) => {
                    setDateRange(val);
                  },
                  open: openCalender,
                  setOpen: setOpenCalender,
                }}
                pagination={{
                  startRecord,
                  endRecord,
                  totalRecords: totalCount,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage,
                  setPageSize: onSelectPageSize,
                  pageSize,
                }}
                customHeaderStyles={{
                  paddingLeft: 0,
                  paddingRight: 0,
                }}
              />
            </div>
            <AppliedSmartFilterView />
            <div className="turnover-scheme-details-table-wrapper">
              <AllInclusiveTable
                columns={columns}
                data={tableData || []}
                overrideCellWidth={true}
                customStyles={{
                  borderTop: '1px solid #EEEFF2',
                  borderBottom: '1px solid #EEEFF2',
                  fontColor: '#595959',
                }}
                wrapperClassName="fixActionColumn turnover-scheme-details-table"
              />
            </div>
          </>
        )}
      </div>
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
    </div>
  );
};
