import React, { useContext, useEffect, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import { AllInclusiveTable, ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  ColumnConfig,
  SortDirection,
  getWorkspaceId,
  useAppSelector,
  useTopCustomersByOrderValueMutation,
  CustomersByOrderValueResponse,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getCalculatedAmount } from '@zonofi/common';

export const TopCustomers: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const [customerByOrderValue, customerByOrderValueResponse] =
    useTopCustomersByOrderValueMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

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
      startDate: moment(dateRange.startDate).format().toString(),
      endDate: moment(dateRange.endDate).format().toString(),
      sortDirection: SortDirection.DESCENDING,
      pageNo: 1,
      pageSize: 10,
    });
  }, [dateRange]);

  return (
    <HomeCard title="Top Order Value Customers" showDateSelection={true}>
      {customerByOrderValueResponse?.isLoading ? (
        <div className="top-customer-chart-skeleton">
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
