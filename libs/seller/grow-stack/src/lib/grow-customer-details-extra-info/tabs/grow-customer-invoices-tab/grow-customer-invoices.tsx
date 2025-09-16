import { InvoiceStatusTags } from '@zonofi/commerce-common';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import './grow-customer-invoices.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';
import { isNull } from 'lodash';

export const GrowCustomerInvoices: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);

  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const [sortBy, setSortBy] = useState('invoiceDate');
  const [sortDirection, setSortDirection] = useState('DESC');

  const [fetchInvoicesAPI, fetchInvoicesAPIResponse] =
    useLazyGetInvoiceListQuery();

  const columnConfig: Record<string, ColumnConfig> = {
    invoiceNumberDate: {
      name: 'Invoice No. & Date',
      isComponent: true,
    },
    dueDate: {
      name: 'Due Date',
      sortField: 'dueDate',
      alignment: 'flex-end',
    },
    customerName: {
      name: 'Customer Name',
      isComponent: true,
    },
    invoiceAmount: {
      name: 'Invoice Amount',
      sortField: 'invoiceAmount',
      alignment: 'flex-end',
    },
    status: {
      name: 'Status',
      isComponent: true,
    },
  };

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
        invoiceAmount: getFormattedAmount(invoice?.invoiceAmount),
        status: <InvoiceStatusTags invoiceStatus={invoice?.invoiceStatus} />,
      };
    });
  };

  useEffect(() => {
    fetchInvoicesAPI({
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      sortBy: sortBy,
      sortDirection: sortDirection,
      inviteId: customerId || '',
    });
  }, [pageNo, sortBy, sortDirection, pageSize, workspaceId]);

  return (
    <div className="grow-customer-invoices">
      <div className="grow-customer-invoices-header">
        <CustomHeader
          heading={{ text: 'Invoices' }}
          left={['heading']}
          right={['pagination']}
          pagination={{
            startRecord: fetchInvoicesAPIResponse?.data?.startRecord ?? 0,
            endRecord: fetchInvoicesAPIResponse?.data?.endRecord ?? 0,
            totalRecords: fetchInvoicesAPIResponse?.data?.totalInvoices ?? 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              fetchInvoicesAPIResponse?.data?.totalInvoices ?? 0 / pageSize
            ),
            pageSize: pageSize,
            setPageSize: setPageSize,
          }}
        />
      </div>
      {fetchInvoicesAPIResponse?.isLoading ||
      fetchInvoicesAPIResponse?.isFetching ? (
        <TableSkeleton columnCount={4} />
      ) : fetchInvoicesAPIResponse?.data?.invoices?.length === 0 ? (
        <EmptyView header="No Invoices Found" image="" />
      ) : (
        <AllInclusiveTable columns={columns} data={getRowCellDataMap() || []} />
      )}
    </div>
  );
};
