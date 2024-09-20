import React, { useContext, useEffect } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import { AllInclusiveTable, ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  ColumnConfig,
  ProductsByQuantitySoldResponseData,
  SortDirection,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useTopProductsByQuantitySoldMutation,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';

export const BottomProducts: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [productsByQuantityOrdered, productsByQuantityOrderedResponse] =
    useTopProductsByQuantitySoldMutation();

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

  const getRowCellDataMap = (data: ProductsByQuantitySoldResponseData[]) => {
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
    if (loggedInUserType === 'cfa') {
      productsByQuantityOrdered({
        sellerWorkspaceId: workspaceId,
        startDate: startDate,
        endDate: endDate,
        sortDirection: SortDirection.ASCENDING,
        pageNo: 1,
        pageSize: 10,
        cfaId: cfaId,
      });
    } else {
      productsByQuantityOrdered({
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
    <HomeCard title="Bottom Moving Products">
      {productsByQuantityOrderedResponse?.isLoading ? (
        <div className="bottom-customer-chart-skeleton">
          <ChartSkeleton />
        </div>
      ) : productsByQuantityOrderedResponse?.isError ||
        productsByQuantityOrderedResponse?.data?.data?.length === 0 ? (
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
            productsByQuantityOrderedResponse?.data?.data ?? []
          )}
        />
      )}
    </HomeCard>
  );
};
