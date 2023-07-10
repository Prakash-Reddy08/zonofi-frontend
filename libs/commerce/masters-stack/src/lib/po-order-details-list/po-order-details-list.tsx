import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  colors,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import { View } from 'react-native';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import { POLines } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
export interface PoOrderDetailsListProps {
  data: POLines[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
  setSelectedProductId: (id: number) => void;
  setIsOpen: (state: boolean) => void;
}

export const PoOrderDetailsList: React.FC<PoOrderDetailsListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
  setIsOpen,
  setSelectedProductId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate
  );

  const getRowCellDataMap = (orderItems: POLines[]) => {
    return orderItems.map((item) => {
      return {
        skuCode: {
          title: item?.sku,
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            setSelectedProductId(Number(item?.sku));
          },
        },
        coNo: '-',
        productTitle: item?.product?.name ?? '-',
        orderNo: {
          title: item?.refOrderNumber,
          isHyperLink: true,
          navigate: () => item?.orderId && handleNavigate(item.orderId),
        },
        status: item?.status ? (
          <OrderStatusTags orderStatus={item?.status} inList={true} />
        ) : (
          '-'
        ),
        pts: getFormattedAmount(Number(item?.unitPrice)),

        orderedQty: item?.quantity,
        orderedAmt: item?.linePriceWithTax
          ? getFormattedAmount(Number(item?.linePriceWithTax))
          : '₹ 0', // added to handle case when null is coming from backend
        tax: getFormattedAmount(Number(item?.taxAmount)),
        orderSaving: getFormattedAmount(Number(item?.discount)),
        divisions: item?.divisionName || '-',
        cfa: item?.CFA || '-',
        invoicedItems: item?.invoices?.invoicedItem || '-',
        invoicedValue: item?.invoices?.totalAmount || '-',
      };
    });
  };
  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
      />
    </View>
  );
};

export default PoOrderDetailsList;
