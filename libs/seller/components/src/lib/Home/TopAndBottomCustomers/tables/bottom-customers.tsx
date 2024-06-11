import React, { useContext, useEffect, useState } from 'react';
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
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';

export const BottomCustomers: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);

  const [customerByOrderValue, customerByOrderValueResponse] =
    useBottomCustomersByOrderValueMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  const columnConfig: Record<any, ColumnConfig> = {
    customerName: {
      name: 'Customer',
      isComponent: true,
    },
    ordersValue: {
      name: 'Order Value',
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
      };
    });
  };

  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    customerByOrderValue({
      sellerWorkspaceId: workspaceId,
      startDate: startDate,
      endDate: endDate,
      sortDirection: SortDirection.ASCENDING,
      pageNo: 1,
      pageSize: 10,
    });
  }, [startDate, endDate]);

  return (
    <HomeCard title="Bottom Order Value Customers">
      {customerByOrderValueResponse?.isLoading ? (
        <div className="bottom-customer-chart-skeleton">
          <ChartSkeleton />
        </div>
      ) : customerByOrderValueResponse?.isError ||
        customerByOrderValueResponse?.data?.length === 0 ? (
        <span
          className="top-and-bottom-customers-no-data-table"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(customerByOrderValueResponse?.data ?? [])}
        />
      )}
    </HomeCard>
  );
};
