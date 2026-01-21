import React, { useState } from 'react';
import './turnover-scheme-details.scss';

import {
  AllInclusiveTable,
  Avatar,
  SHARED_SVGS,
  CFA_COMMERCE_APP_ROUTES,
  SHARED_PNGS,
  EmptyViewNew,
} from '@zonofi/shared';
import { CustomHeader } from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import {
  SiftScreenEnum,
  useAppSelector,
  getWorkspaceId,
  dispatch,
  updateActionToastData,
  MultiToastType,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { KebabMenu } from '@zonofi/zo-components';
import { useNavigate } from 'react-router-dom';
import { useDeleteTurnoverSchemeMutation } from '@zonofi/graph-ql-store';
import { Dialog, Button } from '@mui/material';
import { TurnoverSchemeDetailsHeader } from './turnover-scheme-details-header';
import {
  useTurnoverSchemeDetails,
  TurnOverSchemeCustomer,
  TurnOverSchemeInvoice,
  TurnOverSchemeInvoiceStatus,
} from './hooks/use-turnover-scheme-details';
import { TurnoverSchemeDetailsDrawer } from '../turnover-scheme-details-drawer/turnover-scheme-details-drawer';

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
  } = useTurnoverSchemeDetails();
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

  const getCustomersTableData = (customers: TurnOverSchemeCustomer[]) => {
    // #region agent log
    console.log(
      '[DEBUG] getCustomersTableData - input customers:',
      customers,
      'length:',
      customers.length
    );
    fetch('http://127.0.0.1:7242/ingest/5ff4fa7f-5dd3-4a3d-850f-69819a1d4a95', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        location: 'turnover-scheme-details.tsx:144',
        message: 'getCustomersTableData called',
        data: {
          customersLength: customers.length,
          customers: JSON.stringify(customers),
        },
        timestamp: Date.now(),
        sessionId: 'debug-session',
        runId: 'run1',
        hypothesisId: 'D',
      }),
    }).catch(() => {});
    // #endregion
    return customers.map((cust) => {
      const progress = Math.min(
        100,
        Math.round(
          (cust.contributionAmount / (cust.slab.slabTargetAmount || 1)) * 100
        )
      );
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
        contributionAmount: getFormattedAmount(cust.contributionAmount),
        slab: (
          <div className="turnover-scheme-details-slab-cell">
            <div
              className={`turnover-scheme-details-slab-ring ${getCustomerSlabRingClass(
                cust.slab.slabName
              )}`}
              style={
                {
                  ['--turnover-scheme-details-progress' as any]: `${progress}%`,
                } as React.CSSProperties
              }
            >
              <div className="turnover-scheme-details-slab-ring-inner" />
            </div>
            <div className="turnover-scheme-details-slab-cell-text">
              <GetString
                text={cust.slab.slabName}
                fontSize="14px"
                fontColor="#595959"
                fontStyle="semibold"
              />
              <GetString
                text={getFormattedAmount(cust.slab.slabTargetAmount)}
                fontSize="12px"
                fontStyle="regular"
                fontColor="#8C8C8C"
              />
            </div>
          </div>
        ),
        action: (
          <button type="button" className="turnover-scheme-details-action-link">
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
            <GetString
              text={inv.invoiceNumber}
              fontSize="14px"
              fontColor="#32A7E8"
            />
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
        action: <KebabMenu options={[]} />,
      };
    });
  };

  // #region agent log
  console.log(
    '[DEBUG] tableData - paginatedList:',
    paginatedList,
    'length:',
    paginatedList.length,
    'selectedTab:',
    selectedTab
  );
  const paginatedListSummary = Array.isArray(paginatedList)
    ? paginatedList.map((item: any) => ({
        id: item?.id,
        customerName: item?.customerName || item?.invoiceNumber,
      }))
    : [];
  fetch('http://127.0.0.1:7242/ingest/5ff4fa7f-5dd3-4a3d-850f-69819a1d4a95', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      location: 'turnover-scheme-details.tsx:273',
      message: 'before tableData computation',
      data: {
        paginatedListLength: paginatedList.length,
        selectedTab,
        paginatedListSummary,
      },
      timestamp: Date.now(),
      sessionId: 'debug-session',
      runId: 'run1',
      hypothesisId: 'C',
    }),
  }).catch(() => {});
  // #endregion
  const tableData =
    selectedTab === 'customers'
      ? getCustomersTableData(paginatedList as TurnOverSchemeCustomer[])
      : getInvoicesTableData(paginatedList as TurnOverSchemeInvoice[]);
  // #region agent log
  console.log(
    '[DEBUG] tableData - computed tableData length:',
    tableData?.length,
    'first item keys:',
    tableData?.[0] ? Object.keys(tableData[0]) : 'no items'
  );
  fetch('http://127.0.0.1:7242/ingest/5ff4fa7f-5dd3-4a3d-850f-69819a1d4a95', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      location: 'turnover-scheme-details.tsx:277',
      message: 'tableData computed',
      data: {
        tableDataLength: tableData?.length,
        firstItemKeys: tableData?.[0] ? Object.keys(tableData[0]) : null,
      },
      timestamp: Date.now(),
      sessionId: 'debug-session',
      runId: 'run1',
      hypothesisId: 'C',
    }),
  }).catch(() => {});
  // #endregion

  return (
    <div className="turnover-scheme-details">
      <TurnoverSchemeDetailsHeader
        summaryDetails={turnOverSchemeSummaryDetails}
        onBack={() => window.history.back()}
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
            gap: '16px',
          }}
        >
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
              fontFamily: 'Segoe-UI-Regular',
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
              sx={{
                textTransform: 'none',
                color: '#667085',
                fontFamily: 'Segoe-UI-Regular',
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
              text={getFormattedAmount(
                turnOverSchemeSummaryDetails.kpis.ourProductsAmount
              )}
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
              text="Total Contribution Amount"
              fontSize="12px"
              fontStyle="regular"
              fontColor="#8C8C8C"
            />
            <GetString
              text={getFormattedAmount(
                turnOverSchemeSummaryDetails.kpis.totalContributionAmount
              )}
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
                  text={`Reach ${getFormattedAmount(slab.reachAmount * 100)}`}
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
                extraJSXElements={[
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
                ]}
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
                  listInputItemOptions: [],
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
            <div className="turnover-scheme-details-table-wrapper">
              <AllInclusiveTable
                columns={columns}
                data={(() => {
                  // #region agent log
                  console.log(
                    '[DEBUG] AllInclusiveTable - final tableData length:',
                    tableData?.length
                  );
                  fetch(
                    'http://127.0.0.1:7242/ingest/5ff4fa7f-5dd3-4a3d-850f-69819a1d4a95',
                    {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({
                        location: 'turnover-scheme-details.tsx:670',
                        message: 'AllInclusiveTable data prop',
                        data: { tableDataLength: tableData?.length },
                        timestamp: Date.now(),
                        sessionId: 'debug-session',
                        runId: 'run1',
                        hypothesisId: 'E',
                      }),
                    }
                  ).catch(() => {});
                  // #endregion
                  return tableData || [];
                })()}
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
    </div>
  );
};
