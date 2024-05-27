import React, { useContext, useEffect, useMemo, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import { AllInclusiveTable, ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  ColumnConfig,
  ColumnKey,
  CustomerByOrderValueRes,
  SortDirection,
  getAllAssignedCustomers,
  getWorkspaceId,
  useAppSelector,
  useGetCustomersByOrderValueMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';

export const BottomCustomers: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const [customerByOrderValue, customerByOrderValueResponse] =
    useGetCustomersByOrderValueMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const allAssignedCustomers = useAppSelector(getAllAssignedCustomers);

  const allAssignedCustomersIds = useMemo(
    () => allAssignedCustomers?.map((customer) => customer?.id),
    [allAssignedCustomers]
  );

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().startOf('week').toString(),
    endDate: moment().endOf('day').toString(),
  });

  const columnConfig: Record<any, ColumnConfig> = {
    customerName: {
      name: 'Customer',
    },
    orders: {
      name: 'Orders',
    },
    purchase: {
      name: 'Purchase',
    },
  };

  const getRowCellDataMap = (data: CustomerByOrderValueRes) => {
    return data?.map((item) => {
      return {
        customerName: item?.customerName,
        orders: item?.ordersPlaced,
        purchase: getCalculatedAmount(
          String(Number(item?.purchasedValue) / 100)
        ),
      };
    });
  };

  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    if (allAssignedCustomersIds?.length) {
      customerByOrderValue({
        customerIds: allAssignedCustomersIds,
        sellerWorkspaceId: workspaceId,
        startDate: moment(dateRange.startDate).format().toString(),
        endDate: moment(dateRange.endDate).format().toString(),
        sortBy: 'purchaseValue',
        sortDirection: SortDirection.ASCENDING,
        limit: 10,
      });
    }
  }, [dateRange, allAssignedCustomersIds]);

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
