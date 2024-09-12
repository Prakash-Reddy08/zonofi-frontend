import React, { useContext, useEffect } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import { AllInclusiveTable, ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  ColumnConfig,
  SortDirection,
  getWorkspaceId,
  useAppSelector,
  useBottomCustomersByOrderValueMutation,
  CustomersByOrderValueResponse,
  useGetLoggedInUserType,
  getUserData,
} from '@zonofi/seller-rtk-store';
import { getCalculatedAmount } from '@zonofi/common';

export const BottomCustomers: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [customerByOrderValue, customerByOrderValueResponse] =
    useBottomCustomersByOrderValueMutation();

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

  const getRowCellDataMap = (data: CustomersByOrderValueResponse[]) => {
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
        sortDirection: SortDirection.ASCENDING,
        pageNo: 1,
        pageSize: 10,
        cfaId: cfaId,
      });
    } else {
      customerByOrderValue({
        sellerWorkspaceId: workspaceId,
        startDate: startDate,
        endDate: endDate,
        sortDirection: SortDirection.ASCENDING,
        pageNo: 1,
        pageSize: 10,
      });
    }
  }, [startDate, endDate]);

  return (
    <HomeCard title="Bottom Order Value Customers">
      {customerByOrderValueResponse?.isLoading ? (
        <div className="bottom-customer-chart-skeleton">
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
