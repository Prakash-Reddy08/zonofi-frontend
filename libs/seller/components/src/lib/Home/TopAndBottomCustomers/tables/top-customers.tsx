import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HomeCard } from '../../HomeCard/HomeCard';
import { AllInclusiveTable, ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  ColumnConfig,
  SortDirection,
  getWorkspaceId,
  useAppSelector,
  useTopCustomersByOrderValueMutation,
  CustomerByOrderValuee,
  useGetLoggedInUserType,
  getUserData,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';

export const TopCustomers: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [customerByOrderValue, customerByOrderValueResponse] =
    useTopCustomersByOrderValueMutation();
  const navigate = useNavigate();

  const columnConfig: Record<any, ColumnConfig> = {
    customerName: {
      name: 'Customer',
      isComponent: true,
    },
    ordersValue: {
      name: 'Order Value',
    },
    orderCount: {
      name: 'No. of Orders',
    },
  };

  const getRowCellDataMap = (data: CustomerByOrderValuee[]) => {
    return data?.map((item) => {
      return {
        customerName: (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ ...theme.fontConfig.regular }}>
              {item?.customerName}
            </span>
            <span style={{ ...theme.fontConfig.regular, fontSize: 12 }}>
              {item?.companyName}
            </span>
          </div>
        ),
        ordersValue: getCalculatedAmount(
          String(Number(item?.totalValue) / 100)
        ),
        orderCount: item?.totalOrders,
      };
    });
  };

  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      customerByOrderValue({
        sellerWorkspaceId: workspaceId,
        startDate: startDate,
        endDate: endDate,
        sortDirection: SortDirection.DESCENDING,
        pageNo: 1,
        pageSize: 10,
        cfaId: cfaId,
      });
    } else {
      customerByOrderValue({
        sellerWorkspaceId: workspaceId,
        startDate: startDate,
        endDate: endDate,
        sortDirection: SortDirection.DESCENDING,
        pageNo: 1,
        pageSize: 10,
      });
    }
  }, [startDate, endDate]);

  return (
    <HomeCard
      title="Top Order Value Customers"
      headerBtnText="Top Value Customers"
      onClickTitleBtn={() => {
        navigate('/admin/customer-performance-reports');
      }}
    >
      {customerByOrderValueResponse?.isLoading ? (
        <div className="top-customer-chart-skeleton">
          <ChartSkeleton />
        </div>
      ) : customerByOrderValueResponse?.isError ||
        customerByOrderValueResponse?.data?.data?.length === 0 ? (
        <span
          className="top-and-bottom-customers-no-data-table"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(
            customerByOrderValueResponse?.data?.data ?? []
          )}
        />
      )}
    </HomeCard>
  );
};
