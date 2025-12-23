import React, { useMemo, useState } from 'react';
import './turnover-scheme-details.scss';

import { AllInclusiveTable, Avatar, SHARED_SVGS } from '@zonofi/shared';
import { CustomHeader } from '@zonofi/seller-design-system';
import { GetString } from '@zonofi/zo-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SiftScreenEnum } from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { KebabMenu } from '@zonofi/zo-components';

import { TurnoverSchemeDetailsHeader } from './turnover-scheme-details-header';
import {
  useTurnoverSchemeDetails,
  TurnOverSchemeCustomer,
  TurnOverSchemeInvoice,
  TurnOverSchemeInvoiceStatus,
} from './hooks/use-turnover-scheme-details';
import { turnoverSchemeCustomerConfig } from './configs/turnover-scheme-customers';
import { turnoverSchemeInvoicesConfig } from './configs/turnover-scheme-invoices';
import { TurnoverSchemeDetailsDrawer } from '../turnover-scheme-details-drawer/turnover-scheme-details-drawer';

type DetailsTab = 'customers' | 'invoices';
type InvoiceFilter = 'all' | 'pending' | 'approved' | 'rejected';

const getInitials = (name: string) => {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? '';
  const second =
    parts.length > 1 ? (parts[1]?.[0] ?? '') : (parts[0]?.[1] ?? '');
  return `${first}${second}`.toUpperCase();
};

const getStatusTagClass = (status: TurnOverSchemeInvoiceStatus) => {
  switch (status) {
    case 'Approved':
      return 'turnover-scheme-details-invoice-status turnover-scheme-details-invoice-status--approved';
    case 'Rejected':
      return 'turnover-scheme-details-invoice-status turnover-scheme-details-invoice-status--rejected';
    case 'Pending (Duplicate)':
      return 'turnover-scheme-details-invoice-status turnover-scheme-details-invoice-status--pending-duplicate';
    case 'Pending':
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
  const {
    turnOverSchemeSummaryDetails,
    turnOverSchemeCustomers,
    turnOverSchemeInvoices,
  } = useTurnoverSchemeDetails();

  const [selectedTab, setSelectedTab] = useState<DetailsTab>('customers');
  const [invoiceFilter, setInvoiceFilter] = useState<InvoiceFilter>('all');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [isSchemeDetailsDrawerOpen, setIsSchemeDetailsDrawerOpen] =
    useState(false);

  const [openCalender, setOpenCalender] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(),
    endDate: new Date(),
  });

  const filteredInvoices = useMemo(() => {
    if (selectedTab !== 'invoices') return turnOverSchemeInvoices;
    switch (invoiceFilter) {
      case 'pending':
        return turnOverSchemeInvoices.filter((x) =>
          x.status.startsWith('Pending')
        );
      case 'approved':
        return turnOverSchemeInvoices.filter((x) => x.status === 'Approved');
      case 'rejected':
        return turnOverSchemeInvoices.filter((x) => x.status === 'Rejected');
      case 'all':
      default:
        return turnOverSchemeInvoices;
    }
  }, [invoiceFilter, selectedTab, turnOverSchemeInvoices]);

  const activeList =
    selectedTab === 'customers' ? turnOverSchemeCustomers : filteredInvoices;
  const totalCount = activeList.length;
  const lastPage = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePageNo = Math.min(pageNo, lastPage);
  const startRecord = totalCount === 0 ? 0 : (safePageNo - 1) * pageSize + 1;
  const endRecord = Math.min(totalCount, safePageNo * pageSize);

  const paginatedList = useMemo(() => {
    const start = (safePageNo - 1) * pageSize;
    return activeList.slice(start, start + pageSize);
  }, [activeList, pageSize, safePageNo]);

  const activeColumnConfig =
    selectedTab === 'customers'
      ? (turnoverSchemeCustomerConfig as any)
      : (turnoverSchemeInvoicesConfig as any);
  const columns = useReactTableCell(activeColumnConfig);

  const getCustomersTableData = (customers: TurnOverSchemeCustomer[]) => {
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

  const tableData =
    selectedTab === 'customers'
      ? getCustomersTableData(paginatedList as TurnOverSchemeCustomer[])
      : getInvoicesTableData(paginatedList as TurnOverSchemeInvoice[]);

  const onSelectPageSize = (size: number) => {
    setPageSize(size);
    setPageNo(1);
  };

  const handleTabChange = (tab: DetailsTab) => {
    setSelectedTab(tab);
    setPageNo(1);
    setInvoiceFilter('all');
  };

  return (
    <div className="turnover-scheme-details">
      <TurnoverSchemeDetailsHeader
        summaryDetails={turnOverSchemeSummaryDetails}
        onBack={() => window.history.back()}
        onSchemeDetailsClick={() => setIsSchemeDetailsDrawerOpen(true)}
      />

      <TurnoverSchemeDetailsDrawer
        open={isSchemeDetailsDrawerOpen}
        schemeId={turnOverSchemeSummaryDetails?.schemeCode}
        onClose={() => setIsSchemeDetailsDrawerOpen(false)}
        onClickEdit={() => {}}
        onClickDelete={() => {}}
      />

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
                  text={`Reach ${getFormattedAmount(slab.reachAmount)}`}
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
                  <GetString text="All" fontSize="14px" fontStyle="semibold" />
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
              custom: (
                <button
                  type="button"
                  className="turnover-scheme-details-icon-btn"
                  aria-label="search"
                >
                  <Icon
                    type="material-community"
                    name="magnify"
                    size={18}
                    color="#262626"
                  />
                </button>
              ),
            }}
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
              pageNo: safePageNo,
              lastPage,
              setPageSize: onSelectPageSize,
              pageSize,
            }}
            SiftScreenType={SiftScreenEnum.INVOICE_REPORTS}
            customHeaderStyles={{
              paddingLeft: 0,
              paddingRight: 0,
            }}
          />
        </div>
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
      </div>
    </div>
  );
};
