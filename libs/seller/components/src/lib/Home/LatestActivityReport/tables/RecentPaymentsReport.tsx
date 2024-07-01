import {
  AllInclusiveTable,
  ChartSkeleton,
  PaymentStatusTag,
  ThemeContext,
} from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import React, { useContext, useEffect } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  RecentPaymentsReportResponse,
  getUserData,
  useGetLoggedInUserType,
  useLazyRecentPaymentReportQuery,
} from '@zonofi/seller-rtk-store';
import '../LatestActivityReport.scss';
import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';

export const RecentPaymentsReport: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchPaymentsOrders, fetchRecentPaytmentsResponse] =
    useLazyRecentPaymentReportQuery();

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

  const getRowCellDataMap = (data: RecentPaymentsReportResponse[]) => {
    return data?.map((item) => {
      const isSubmitted = item?.status === 'Submitted' ? '#B1C4ED' : '#B1D7A4';
      console.log(
        'PaymentStatusTag({ status: item?.status }): ',
        PaymentStatusTag({ status: item?.status })
      );
      return {
        paymentId: (
          <button
            onClick={() =>
              navigate(`/admin/payments/details/${item?.paymentid}`, {
                state: {
                  paymentId: item?.paymentid,
                },
              })
            }
            type="button"
            className="recent-id"
          >
            {item?.paymentcode}
          </button>
        ),
        date: item?.paymentdate,
        value: item?.totalvalue,
        customer: item?.customername,
        status: (
          <span
            style={{
              background: isSubmitted,
              padding: '8px',
              color: 'black',
              borderRadius: '4px',
            }}
          >
            {item?.status}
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
      });
    } else {
      fetchPaymentsOrders({
        sellerWorkspaceId: workspaceId,
      });
    }
  }, []);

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
        fetchRecentPaytmentsResponse?.data?.length === 0 ? (
        <span
          className="recent-latest-no-data-table"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(fetchRecentPaytmentsResponse?.data ?? [])}
        />
      )}
    </HomeCard>
  );
};
