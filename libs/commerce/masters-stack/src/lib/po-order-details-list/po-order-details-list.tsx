import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext,
  CustomPopUp,
  titleTruncate,
  colors,
  OrderStatusTags
} from '@zonofi/shared';
import { View } from 'react-native';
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
  setSelectedProductId: (id: string) => void;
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

  const getSequence = (sequenceNumber: any, array: POLines[]) => {
    const sequence = Number(sequenceNumber);
    const isZero = array.find((item: any) => item.sequence === 0);
    if (isZero) {
      return sequence + 1;
    }
    return sequence;
  };

  const getRowCellDataMap = (orderItems: POLines[]) => {
    return orderItems.map((item) => {
      return {
        sequence: item?.sequence?.toString()
          ? getSequence(item?.sequence, orderItems)
          : '-',
        skuCode: {
          title: item?.productVariant?.sku,
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            item?.productVariant?.sku &&
              setSelectedProductId(item?.productVariant?.sku);
          },
        },

        coNo: item.erpOrderNumber ?? '-',
        productTitle: {
          text:
            item?.productVariant?.translations &&
            isArray(item?.productVariant?.translations) ? (
              item?.productVariant?.translations[0]?.name.length > 20 ? (
                <CustomPopUp
                  icon={
                    <p
                      style={{
                        fontSize: 16,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        padding: 0,
                        margin: 0,
                        marginBottom: 3,
                      }}
                    >
                      {titleTruncate(
                        item?.productVariant?.translations[0]?.name ?? '-',
                        20
                      )}
                    </p>
                  }
                  arrow={true}
                  color={'#9399B0'}
                  event={'hover'}
                  content={
                    <span
                      style={{
                        color: colors.white.color,
                        fontSize: 16,
                        ...theme.fontConfig.regular,
                      }}
                    >
                      {item?.productVariant?.translations[0]?.name}
                    </span>
                  }
                  padding={'10px'}
                  border={{
                    borderRadius: 3,
                  }}
                />
              ) : (
                item?.productVariant?.translations[0]?.name ?? '-'
              )
            ) : (
              '-'
            ),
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
        packSize: item?.packSize ?? '-',
        uploadedQty: item?.uploadedQty,
        pts: getFormattedAmount(Number(item?.unitPrice)),
        orderedQty: item?.quantity,
        orderedAmt: getFormattedAmount(
          Number(item?.discountedLinePriceWithTax ?? '0')
        ),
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
        minHeight={'72vh'}
        maxHeight={'72vh'}
      />
    </View>
  );
};

export default PoOrderDetailsList;
