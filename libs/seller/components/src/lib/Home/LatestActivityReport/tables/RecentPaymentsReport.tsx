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
  useGetPaymentReportApiMutation,
  PaymentStatusCode,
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

interface RecentPaymentsReport {
  selectedDate: SelectedDateRange;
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
        return 'SENT';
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
      name: 'Payment Date',
    },
    value: {
      name: 'Value',
    },
    customer: {
      name: 'Customer',
      isComponent: true,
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
        value: getFormattedAmount(Number(item?.transactionValue), true),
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
        status: (
          <div
            style={{
              backgroundColor: 'rgba(100, 230, 186, 0.1)',
              borderColor: 'rgba(0, 0, 0, 0)',
              paddingRight: '4px',
              paddingLeft: '4px',
            }}
          >
            <span
              style={{
                color: 'rgb(0, 193, 127)',
                fontSize: '12px',
                fontFamily: 'Segoe-UI-Bold',
                fontWeight: 900,
              }}
            >
              {getStatusName(item?.status)}
            </span>
          </div>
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
        startDate: moment(selectedDate?.range().startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(selectedDate?.range().endDate)
          .format('YYYY-MM-DD')
          .toString(),
        orderBy: [
          {
            column: 'paymentDate',
            order: 'DESC',
          },
          {
            column: 'referenceNumber',
            order: 'ASC',
          },
        ],
      });
    } else {
      fetchPaymentsOrders({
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
            column: 'paymentDate',
            order: 'DESC',
          },
          {
            column: 'referenceNumber',
            order: 'ASC',
          },
        ],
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
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoPaymentsImage}
          heading={'No Payments Found'}
          text={
            'No payment transactions found for this period. You’ll be able to track collections, modes of payment, and payment status here'
          }
          textContainerStyles={{
            width: '570px',
          }}
        />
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
