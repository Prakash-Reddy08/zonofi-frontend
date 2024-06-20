import { AllInclusiveTable, ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

import React, { useContext, useEffect, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import "../LatestActivityReport.scss"

import {
  ColumnConfig,
  RecentOrdersReportResponse,
  getWorkspaceId,
  useAppSelector,
  useLazyRecentOrdersReportQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Icon } from '@mui/material';

export const RecentOrdersReport: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchRecentOrders, fetchRecentOrdersResponse] =
    useLazyRecentOrdersReportQuery();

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
  const handleNavigation = () => {
   
    navigate('/admin/orders');
  };
  const getRowCellDataMap = (data: RecentOrdersReportResponse[]) => {
    return data?.map((item) => {
      const isSubmitted = item?.status === 'Submitted' ? '#B1C4ED' : '#B1D7A4';

      return {
        orderId: (
          <button
            onClick={handleNavigation}
            type="button"
            className='recent-id'
          >
            {item?.orderid}
          </button>
        ),
        orderDate: item?.orderdate,
        qty: item?.numproducts,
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
    fetchRecentOrders({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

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
        <span
          className="recent-latest-customers-no-data-table"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(fetchRecentOrdersResponse?.data ?? [])}
        />
      )}
    </HomeCard>
  );
};
