import React, { useContext, useEffect, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import { AllInclusiveTable, ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  ColumnConfig,
  ProductsByQuantitySoldResponse,
  SortDirection,
  getWorkspaceId,
  useAppSelector,
  useTopProductsByQuantitySoldMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getFormattedAmount } from '@zonofi/common';

export const BottomProducts: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);

  const [productsByQuantityOrdered, productsByQuantityOrderedResponse] =
    useTopProductsByQuantitySoldMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  const columnConfig: Record<any, ColumnConfig> = {
    name: {
      name: 'Name',
    },
    qty: {
      name: 'QTY',
    },
    minPrice: {
      name: 'Min Price',
    },
    maxPrice: {
      name: 'Max Price',
    },
    asp: {
      name: 'ASP',
    },
    // sales: {
    //   name: 'Sales',
    // },
  };

  const getRowCellDataMap = (data: ProductsByQuantitySoldResponse[]) => {
    return data?.map((item) => {
      return {
        name: item?.productname,
        qty: item?.quantity,
        minPrice: getFormattedAmount(Number(item?.minimumprice) / 100),
        maxPrice: getFormattedAmount(Number(item?.maximumprice) / 100),
        asp: getFormattedAmount(Number(item?.asp) / 100),
        // sales: '',
      };
    });
  };

  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    productsByQuantityOrdered({
      sellerWorkspaceId: workspaceId,
      startDate: startDate,
      endDate: endDate,
      sortDirection: SortDirection.ASCENDING,
      pageNo: 1,
      pageSize: 10,
    });
  }, [startDate, endDate]);

  return (
    <HomeCard title="Bottom Moving Products">
      {productsByQuantityOrderedResponse?.isLoading ? (
        <div className="bottom-customer-chart-skeleton">
          <ChartSkeleton />
        </div>
      ) : productsByQuantityOrderedResponse?.isError ||
        productsByQuantityOrderedResponse?.data?.length === 0 ? (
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
            productsByQuantityOrderedResponse?.data ?? []
          )}
        />
      )}
    </HomeCard>
  );
};
