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
import '../LatestActivityReport.scss';

import {
  ColumnConfig,
  OrderStatusEnum,
  RecentOrdersReportResponse,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyRecentOrdersReportQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { OrderStatusTags } from '@zonofi/seller-design-system';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';
interface recentOrdersReport {
  selectedDate: SelectedDateRange;
}

export const RecentOrdersReport: React.FC<recentOrdersReport> = ({
  selectedDate,
}) => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchRecentOrders, fetchRecentOrdersResponse] =
    useLazyRecentOrdersReportQuery();

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      case 'WaitingForCNF':
        return 'WAITING FOR CNF';
      default:
        return status;
    }
  };

  const columnConfig: Record<any, ColumnConfig> = {
    orderId: {
      name: 'Order ID',
      isComponent: true,
    },
    orderDate: {
      name: 'Order Date',
    },
    qty: {
      name: 'QTY',
      alignment: 'flex-end',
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
  };

  const getRowCellDataMap = (data: RecentOrdersReportResponse[]) => {
    return data?.map((item) => {
      const isSubmitted =
        item?.status === OrderStatusEnum.SUBMITTED ? '#B1C4ED' : '#B1D7A4';

      return {
        orderId: (
          <button
            onClick={() =>
              navigate(
                `/admin/orders/${item?.orderid}?customerId=${item?.customerid}`
              )
            }
            type="button"
            className="recent-id"
          >
            {item?.refordernumber}
          </button>
        ),
        orderDate: item?.orderdate,
        qty: item?.numproducts,
        value: getFormattedAmount(Number(item?.totalvalue) / 100),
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
              {item?.customername}
            </span>
          </div>
        ),
        status: (
          <OrderStatusTags orderStatus={getStatus(item.status)} inList={true} />
        ),
      };
    });
  };
  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      fetchRecentOrders({
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
        startDate: moment(selectedDate?.range().startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(selectedDate?.range().endDate)
          .format('YYYY-MM-DD')
          .toString(),
      });
    } else {
      fetchRecentOrders({
        sellerWorkspaceId: workspaceId,
        startDate: moment(selectedDate?.range().startDate)
          .format('YYYY-MM-DD')
          .toString(),
        endDate: moment(selectedDate?.range().endDate)
          .format('YYYY-MM-DD')
          .toString(),
      });
    }
  }, [selectedDate]);

  return (
    <HomeCard
      title="Recent Orders"
      headerBtnText="Go to Orders Page"
      onClickTitleBtn={() => {
        navigate('/admin/orders');
      }}
    >
      {fetchRecentOrdersResponse?.isLoading ? (
        <div className="recent-latest-chart-skeleton">
          <ChartSkeleton />
        </div>
      ) : fetchRecentOrdersResponse?.isError ||
        fetchRecentOrdersResponse?.data?.length === 0 ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoOrdersImage}
          heading={'No Orders Found'}
          text={
            'No customer orders recorded for the selected period. Order trends, volume, and buyer activity will appear here once available'
          }
          textContainerStyles={{
            width: '400px',
          }}
        />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(fetchRecentOrdersResponse?.data ?? [])}
        />
      )}
    </HomeCard>
  );
};
