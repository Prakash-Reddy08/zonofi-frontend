import React from 'react';
import { InvoiceStatusTags } from '@zonofi/commerce-common';
import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import './grow-customer-invoices.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import { isNull } from 'lodash';
import { useGrowCustomerInvoices } from './use-grow-customer-invoices';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';
import { GrowCustomerDetailsNoInfo } from '../../grow-customer-info-no-data';

export const GrowCustomerInvoices: React.FC = () => {
  const {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    fetchInvoicesAPIResponse,
    columnConfig,
    fetchInvoiceAPIFn,
    dateSelectionRange,
    setDateSelectionRange,
    setOpenCalender,
    openCalender,
  } = useGrowCustomerInvoices();

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );

  const getRowCellDataMap = () => {
    return fetchInvoicesAPIResponse?.data?.invoices?.map((invoice) => {
      return {
        invoiceNumberDate: (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span className="seller-font-size-regular">
              {invoice?.docNumber ?? '-'}
            </span>
            <span
              style={{
                color: '#8c8c8c',
              }}
              className="seller-font-size-small"
            >
              {moment(invoice?.invoiceDate).format('Do MMM, YYYY')}
            </span>
          </div>
        ),
        dueDate: !isNull(invoice?.dueDate)
          ? moment(invoice?.dueDate).format('Do MMM, YYYY')
          : '-',
        customerName: (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ZoAvatar
              title={invoice?.customerName ? invoice.customerName : ''}
              shape="round"
              variant={AvatarSizeVariants.LARGE}
            />
            <span
              style={{
                color: '#454545',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: 180,
              }}
              className="seller-font-size-regular primary-font-semibold"
            >
              {invoice?.customerName ?? '-'}
            </span>
          </div>
        ),
        invoiceAmount: getFormattedAmount(invoice?.invoiceAmount, true),
        status: <InvoiceStatusTags invoiceStatus={invoice?.invoiceStatus} />,
      };
    });
  };

  return (
    <div className="grow-customer-invoices">
      <div className="grow-customer-invoices-header">
        <CustomHeader
          heading={{ text: 'Invoices' }}
          left={['heading']}
          right={['search', 'filter', 'calendar', 'pagination']}
          pagination={{
            startRecord: fetchInvoicesAPIResponse?.data?.startRecord ?? 0,
            endRecord: fetchInvoicesAPIResponse?.data?.endRecord ?? 0,
            totalRecords: fetchInvoicesAPIResponse?.data?.totalInvoices ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              (fetchInvoicesAPIResponse?.data?.totalInvoices ?? 0) / pageSize
            ),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions.invoiceStatus],
            stringInputItemOptions: [],
          }}
          search={{
            handleKeyEnter: () => fetchInvoiceAPIFn(true),
            renderSearchCard: undefined,
            searchData: fetchInvoicesAPIResponse?.data?.invoices ?? [],
            showSearchCard: false,
            isLoading: fetchInvoicesAPIResponse?.isLoading,
            onCancelSearch: () => fetchInvoiceAPIFn(false),
            showEnterIcon: true,
            placeholderText:
              'Search by Customer Name, Customer Code, Mobile Number',
          }}
          calendar={{
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
        />
      </div>
      <AppliedSmartFilterView />
      {fetchInvoicesAPIResponse?.isLoading ||
      fetchInvoicesAPIResponse?.isFetching ? (
        <TableSkeleton columnCount={4} />
      ) : fetchInvoicesAPIResponse?.data?.invoices?.length === 0 ? (
        <GrowCustomerDetailsNoInfo
          title="No Invoices Found"
          image={SHARED_PNGS.NoInvoicesImage}
          imageWidth={90}
          imageHeight={90}
        />
      ) : (
        <AllInclusiveTable
          wrapperClassName="fixActionColumn order-data-table"
          columns={columns}
          data={getRowCellDataMap() || []}
        />
      )}
    </div>
  );
};
