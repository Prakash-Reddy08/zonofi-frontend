import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext,
} from '@zonofi/shared';
import { View } from 'react-native';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import { POLines } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { isArray } from 'lodash';
import _ from 'lodash';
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
          title: item?.productVariant?.sku,
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            setSelectedProductId(Number(item?.productVariant?.sku));
          },
        },

        coNo: item.erpOrderNumber ?? '-',
        productTitle: {
          text:
            item?.productVariant?.translations &&
            isArray(item?.productVariant?.translations)
              ? item?.productVariant?.translations[0].name ?? '-'
              : '-',
          promotionId:
            item?.promotionIds && !_.isEmpty(item?.promotionIds)
              ? Number(item?.promotionIds[0])
              : 0,
        },
        orderNo: {
          title: item?.refOrderNumberL,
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
        orderedAmt: getFormattedAmount(Number(item?.linePrice ?? '0')),
        tax: getFormattedAmount(
          Number(item?.linePriceWithTax) - Number(item?.linePrice) ?? 0
        ),
        orderSaving: getFormattedAmount(
          Number(item?.linePrice) - Number(item?.discountedLinePrice)
        ),
        divisions: item?.divisionName || '-',
        cfa: item?.cfa || '-',
        invoicedItems:
          item?.invoiceLineSummary?.invoicedItem === 0
            ? item?.invoiceLineSummary?.invoicedItem
            : item?.invoiceLineSummary?.invoicedItem ?? '-',
        invoicedValue: item?.invoiceLineSummary?.totalAmount || '-',
      };
    });
  };
  return (
    <View style={{ flex: 1, height: '90vh', zIndex: -1 }}>
      <AllInclusiveTable
        wrapperClassName="fixActionColumn"
        columns={columns}
        data={getRowCellDataMap(data ?? [])}
      />
    </View>
  );
};

export default PoOrderDetailsList;
