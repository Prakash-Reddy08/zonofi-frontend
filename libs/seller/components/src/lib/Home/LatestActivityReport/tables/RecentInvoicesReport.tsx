import {
  AllInclusiveTable,
  ChartSkeleton,
  EmptyViewNew,
  SelectedDateRange,
  SHARED_PNGS,
  ThemeContext,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

import React, { useContext, useEffect } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  getUserData,
  useGetLoggedInUserType,
  useInvoiceReportMutation,
} from '@zonofi/seller-rtk-store';
import '../LatestActivityReport.scss';

import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';

interface RecentInvoicesReport {
  selectedDate: SelectedDateRange;
}

export const RecentInvoicesReport: React.FC<RecentInvoicesReport> = ({
  selectedDate,
}) => {
  const navigate = useNavigate();

  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  // const [fetchRecentInvoice, fetchRecentInvoiceResponse] =
  //   useLazyRecentInvoiceReportQuery();
  const [fetchRecentInvoice, fetchRecentInvoiceResponse] =
    useInvoiceReportMutation();

  enum PaymentCodes {
    All_Payments = '',
    Pending = 'P',
    PartiallyPaid = 'PP',
    Paid = 'PD',
    Cancelled = 'C',
    OverDue = 'OD',
    UnPaid = 'UD',
  }

  const getTag = (mainText: string, background: string, color: string) => (
    <div
      style={{
        backgroundColor: background,
        borderColor: 'transparent',
        borderRadius: 5,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 5,
        paddingRight: 5,
        marginBottom: 3,
      }}
    >
      <span
        style={{
          color: color,
          fontSize: 12,
          ...theme.fontConfig.regular,
        }}
      >
        {mainText}
      </span>
    </div>
  );

  const getStatus = (status: string, theme: any) => {
    switch (status) {
      case PaymentCodes.All_Payments:
        return getTag(
          'All PAYMENTS',
          theme.orderStatusTags.submitted.backgroundColor,
          theme.orderStatusTags.submitted.text
        );
      case PaymentCodes.Cancelled:
        return getTag(
          'CANCELLED',
          theme.orderStatusTags.cancelled.backgroundColor,
          theme.orderStatusTags.cancelled.text
        );
      case PaymentCodes.PartiallyPaid:
        return getTag(
          'PARTIALLY PAID',
          theme.orderStatusTags.waiting.backgroundColor,
          theme.orderStatusTags.waiting.text
        );
      case PaymentCodes.OverDue:
        return getTag(
          'OVER DUE',
          theme.orderStatusTags.cancelled.backgroundColor,
          theme.orderStatusTags.cancelled.text
        );
      case PaymentCodes.Paid:
        return getTag(
          'PAID',
          theme.orderStatusTags.submitted.backgroundColor,
          theme.orderStatusTags.submitted.text
        );
      case PaymentCodes.Pending:
        return getTag(
          'PENDING',
          theme.orderStatusTags.waiting.backgroundColor,
          theme.orderStatusTags.waiting.text
        );
      case PaymentCodes.UnPaid:
        return getTag(
          'UN PAID',
          theme.orderStatusTags.waiting.backgroundColor,
          theme.orderStatusTags.waiting.text
        );
      default:
        return null;
    }
  };

  const columnConfig: Record<any, ColumnConfig> = {
    invoiceId: {
      name: 'Invoice Number',
      isComponent: true,
    },
    date: {
      name: 'Invoice Date',
    },

    value: {
      name: 'Value',
      alignment: 'flex-end',
    },
    customer: {
      name: 'Customer',
      isComponent: true,
    },
    status: {
      name: 'Status',
      isComponent: true,
    },
    qty: {
      name: 'QTY',
    },
  };

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item) => {
      const isSubmitted = item?.status === 'Submitted' ? '#B1C4ED' : '#B1D7A4';

      return {
        invoiceId: (
          <button
            onClick={() =>
              navigate(
                `/admin/invoices/details?id=${item?.invoiceId}&inviteId=${item.customerId}`
              )
            }
            type="button"
            className="recent-id"
          >
            {item?.docNumber}
          </button>
        ),
        date: item?.invoiceDate,
        qty: item?.qty || 0,
        value: getFormattedAmount(Number(item?.invoiceValue), true),
        customer: (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: 'Segoe-UI-VF',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                color: 'rgb(52, 167, 232)',
              }}
            >
              {item?.customerFirmName}
            </span>
            <span
              style={{
                color: 'rgb(117, 129, 149)',
                fontFamily: 'Segoe-UI-VF',
                fontWeight: '500',
                fontSize: 12,
                margin: 1,
              }}
            >
              {item?.customerName}
            </span>
          </div>
        ),
        status: getStatus(item?.invoiceStatus, theme),
      };
    });
  };

  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      fetchRecentInvoice({
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
        pageNo: 1,
        pageSize: 10,
        startDate: moment(selectedDate?.range().startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(selectedDate?.range().endDate)
          .format('YYYY-MM-DD')
          .toString(),
        orderBy: [
          {
            column: 'invoiceDate',
            order: 'DESC',
          },
          {
            column: 'invoiceNumber',
            order: 'ASC',
          },
        ],
      });
    } else {
      fetchRecentInvoice({
        sellerWorkspaceId: workspaceId,
        pageNo: 1,
        pageSize: 10,
        startDate: moment(selectedDate?.range().startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(selectedDate?.range().endDate)
          .format('YYYY-MM-DD')
          .toString(),
        orderBy: [
          {
            column: 'invoiceDate',
            order: 'DESC',
          },
          {
            column: 'invoiceNumber',
            order: 'ASC',
          },
        ],
      });
    }
  }, [selectedDate]);

  return (
    <HomeCard
      title="Recent Invoices"
      headerBtnText="Go to Invoices Page"
      onClickTitleBtn={() => {
        navigate('/admin/invoices');
      }}
    >
      {fetchRecentInvoiceResponse?.isLoading ? (
        <div className="recent-latest-chart-skeleton">
          <ChartSkeleton />
        </div>
      ) : fetchRecentInvoiceResponse?.isError ||
        fetchRecentInvoiceResponse?.data?.data?.length === 0 ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoInvoicesImage}
          heading={'No Invoices Found'}
          text={
            'No invoices generated for this period. Billing activity, status, and invoice amounts will be visible here once records exist.'
          }
          textContainerStyles={{
            width: '400px',
          }}
        />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(fetchRecentInvoiceResponse?.data?.data ?? [])}
        />
      )}
    </HomeCard>
  );
};
