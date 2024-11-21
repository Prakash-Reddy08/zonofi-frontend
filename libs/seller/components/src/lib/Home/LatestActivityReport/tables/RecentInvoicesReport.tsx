import { AllInclusiveTable, ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

import React, { useContext, useEffect } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  RecentInvoicesReportResponse,
  getUserData,
  useGetLoggedInUserType,
  useInvoiceReportMutation,
  useLazyRecentInvoiceReportQuery,
} from '@zonofi/seller-rtk-store';
import '../LatestActivityReport.scss';

import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { getFormattedAmount } from '@zonofi/common';

export const RecentInvoicesReport: React.FC = () => {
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
      name: 'Invoice ID',
      isComponent: true,
    },
    date: {
      name: 'Date',
    },

    value: {
      name: 'Value',
      alignment: 'flex-end',
    },
    customer: {
      name: 'Customer',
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
                `/admin/invoices/details?id=${item?.invoiceid}&inviteId=${item.inviteid}`
              )
            }
            type="button"
            className="recent-id"
          >
            {item?.docnumber}
          </button>
        ),
        date: item?.invoicedate,
        qty: item?.qty || 0,
        value: getFormattedAmount(Number(item?.totalvalue)),
        customer: item?.customername,
        status: getStatus(item?.status, theme),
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
      });
    } else {
      fetchRecentInvoice({
        sellerWorkspaceId: workspaceId,
        pageNo: 1,
        pageSize: 10,
      });
    }
  }, []);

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
        <span
          className="recent-latest-no-data-table"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(fetchRecentInvoiceResponse?.data?.data ?? [])}
        />
      )}
    </HomeCard>
  );
};
