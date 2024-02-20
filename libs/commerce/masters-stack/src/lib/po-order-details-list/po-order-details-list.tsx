import React, { useContext } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext,
  OrderStatusTags,
  ProductQuantityInfo,
} from '@zonofi/shared';
import { View, Text } from 'react-native';
import { EditLineData, POLines } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { isArray } from 'lodash';
import _ from 'lodash';
import { TexWithTruncate } from '@zonofi/shared';
import { TextWithOffer } from '@zonofi/seller-design-system';
export interface PoOrderDetailsListProps {
  data: POLines[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
  setSelectedProductId: (id: string) => void;
  setIsOpen: (state: boolean) => void;
  orderStatus: string;
  isEditable?: boolean;
  poFileId: string;
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData
  ) => void;
  loadingStatus: {
    onSaveLoading: boolean;
    onSaveSuccess: boolean;
    onSaveError: boolean;
  };
}

const getPoFilteredObj = (line: POLines): EditLineData => ({
  sequence: Number(line?.sequence),
  skuCode: line?.productVariant?.sku ?? '-',
  productTitle: {
    text:
      line?.productVariant?.translations &&
      isArray(line?.productVariant?.translations)
        ? line?.productVariant?.translations[0]?.name ?? '-'
        : '-',
    promotionId:
      line?.promotionIds && !_.isEmpty(line?.promotionIds)
        ? Number(line?.promotionIds[0])
        : 0,
  },
  orderNumber: line?.refOrderNumberL,
  promotionIds: line?.promotionIds,
  status: line?.status,
  distributorErpSku: line?.productVariant?.sku ?? '',
  pts: Number(line?.unitPrice),
  tax: getFormattedAmount(
    Number(line?.linePriceWithTax) - Number(line?.linePrice) ?? 0
  ),
  orderSaving: getFormattedAmount(
    Number(line?.linePrice) - Number(line?.discountedLinePrice)
  ),
  packSize: line?.packSize,
  orderedQty: line?.quantity,
  uploadedQty: line?.uploadedQty ?? 0,
  orderedAmt: Number(line?.proratedLinePriceWithTax),
  productVariantId: line?.productVariantId ?? 0,
  id: line?.cfaId ?? '-',
  newQty: line?.quantity,
  orderLineId: line?.orderLineId,
  orderId: line?.orderId,
  poFileLineId: line?.poFileLineId,
  isEdited: false,
  divisionId: line?.divisionId ?? '-',
  divisionName: line?.divisionName ?? '-',
  multiMapping: '',
  minOrderQty: line?.MOQ || 1,
  remapped: false,
  unMapped: false,
  deleted: false,
  moqError: false,
  distributorProductName: line?.uploadedProductName,
  errorMsg: line?.errorMessage ?? '',
});

export const getPoFilteredList = (line: POLines[]): EditLineData[] => {
  const filteredList = line?.map((item: POLines) => getPoFilteredObj(item));
  return filteredList;
};

export const PoOrderDetailsList: React.FC<PoOrderDetailsListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
  setIsOpen,
  setSelectedProductId,
  orderStatus,
  poFileId,
  updateEditableData,
  loadingStatus,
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

  const renderStatus = (status: string) => {
    if (status === 'ORDER_CREATED') {
      return 'AddingItems';
    } else if (status === 'MAPPED' || status === 'MAPPING') {
      return 'MAPPED';
    } else {
      return status;
    }
  };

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
          title: item?.productVariant?.sku ?? '-',
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            item?.productVariant?.sku &&
              setSelectedProductId(item?.productVariant?.sku);
          },
        },

        coNo: item.erpOrderNumber ?? '-',
        dtProductTitle: (
          <TexWithTruncate title={item?.uploadedProductName ?? '-'} />
        ),
        productTitle: (
          <TextWithOffer
            text={
              item?.productVariant?.translations &&
              isArray(item?.productVariant?.translations)
                ? item?.productVariant?.translations[0]?.name ?? '-'
                : '-'
            }
            promotionId={
              item?.promotionIds && !_.isEmpty(item?.promotionIds)
                ? Number(item?.promotionIds[0])
                : 0
            }
          />
        ),
        orderNo: {
          title: item?.refOrderNumberL ?? '-',
          isHyperLink: true,
          navigate: () => item?.orderId && handleNavigate(item.orderId),
        },
        status: item?.status ? (
          <OrderStatusTags
            orderStatus={renderStatus(item?.status)}
            inList={true}
          />
        ) : (
          '-'
        ),
        packSize: item?.packSize ?? '-',
        uploadedQty: item?.uploadedQty,
        orderedQty: (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
                marginRight: 2,
              }}
            >
              {item?.quantity}
            </Text>
            <ProductQuantityInfo
              orderedQty={item?.quantity ?? 0}
              uploadedQty={item?.uploadedQty ?? 0}
              minOrderQty={item?.MOQ ?? 0}
            />
          </View>
        ),
        roundedAmount: item?.roundedAmount ?? '-',
        orderedAmt: getFormattedAmount(
          Number(item?.discountedLinePriceWithTax ?? '0')
        ),
        pts: getFormattedAmount(Number(item?.unitPrice)),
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
