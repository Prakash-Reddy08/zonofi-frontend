import {
  AllInclusiveTable,
  ChartSkeleton,
  PaymentStatusTag,
  SelectedReportDate,
  ThemeContext,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import React, { useContext, useEffect } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  RecentPaymentsReportResponse,
  getUserData,
  useGetLoggedInUserType,
  useGetPaymentReportApiMutation,
} from '@zonofi/seller-rtk-store';
import '../LatestActivityReport.scss';
import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { PaymentStatusCode, getFormattedAmount } from '@zonofi/common';
import moment from 'moment';

interface RecentPaymentsReport {
  selectedDate: SelectedReportDate;
}

export const RecentPaymentsReport: React.FC<RecentPaymentsReport> = ({
  selectedDate,
}) => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchPaymentsOrders, fetchRecentPaytmentsResponse] =
    useGetPaymentReportApiMutation();

  const getStatusName = (status: string) => {
    switch (status) {
      case PaymentStatusCode.PAID:
        return 'PAID';
      case PaymentStatusCode.Settled:
        return 'SETTLED';
      case PaymentStatusCode.CONFIRMED:
        return 'CONFIRMED';
      case PaymentStatusCode.SENT:
        return 'SEND';
      default:
        return '';
    }
  };

  const columnConfig: Record<any, ColumnConfig> = {
    paymentId: {
      name: 'Payment ID',
      isComponent: true,
    },
    date: {
      name: 'Date',
    },
    value: {
      name: 'Value',
    },
    customer: {
      name: 'Customer',
    },
    status: {
      name: 'Status',
      isComponent: true,
    },
  };

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item) => {
      const isSubmitted = item?.status === 'Submitted' ? '#B1C4ED' : '#B1D7A4';

      return {
        paymentId: (
          <button
            onClick={() =>
              navigate(`/admin/payments/details/${item?.paymentId}`, {
                state: {
                  paymentId: item?.paymentId,
                },
              })
            }
            type="button"
            className="recent-id"
          >
            {item?.paymentCode}
          </button>
        ),
        date: item?.paymentDate,
        value: getFormattedAmount(Number(item?.transactionValue)/100),
        customer: item?.customerName,
        status: (
          <span
            style={{
              background: isSubmitted,
              padding: '8px',
              color: 'black',
              borderRadius: '4px',
            }}
          >
            {getStatusName(item?.status)}
          </span>
        ),
      };
    });
  };
  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      fetchPaymentsOrders({
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
        pageNo: 1,
        pageSize: 10,
        startDate: moment(selectedDate?.dateTime?.startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(selectedDate?.dateTime?.endDate)
          .format('YYYY-MM-DD')
          .toString(),
      });
    } else {
      fetchPaymentsOrders({
        sellerWorkspaceId: workspaceId,
        pageNo: 1,
        pageSize: 10,
        startDate: moment(selectedDate?.dateTime?.startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(selectedDate?.dateTime?.endDate)
          .format('YYYY-MM-DD')
          .toString(),
      });
    }
  }, [selectedDate]);

  return (
    <HomeCard
      title="Recent Payments"
      headerBtnText="Go to Payments Page"
      onClickTitleBtn={() => {
        navigate('/admin/payments');
      }}
    >
      {fetchRecentPaytmentsResponse?.isLoading ? (
        <div className="recent-latest-chart-skeleton">
          <ChartSkeleton />
        </div>
      ) : fetchRecentPaytmentsResponse?.isError ||
        fetchRecentPaytmentsResponse?.data?.data?.length === 0 ? (
        <span
          className="recent-latest-no-data-table"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(
            fetchRecentPaytmentsResponse?.data?.data ?? []
          )}
        />
      )}
    </HomeCard>
  );
};
