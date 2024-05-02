import React, { useContext, useRef, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  ThemeContext,
  OrderStatusTags,
  LoadingSpinner,
  Theme,
} from '@zonofi/shared';
import { View, Image } from 'react-native';
import { EditLineData, POLines } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { isArray } from 'lodash';
import _ from 'lodash';
import { TexWithTruncate } from '@zonofi/shared';
import { TextWithOffer } from '@zonofi/seller-design-system';
import { ReplaceProduct } from '../replace-product/replace-product';

export interface PoOrderDetailsListProps {
  data: POLines[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
  setSelectedProductId: (id: string) => void;
  setIsOpen: (state: boolean) => void;
  isEditable?: boolean;
  poFileId: string;
  modeOfOrder?: string;
  onSave: (updatedLine: {
    orderId: string;
    qty: string;
    productVariantId: number;
    price?: number;
    orderLineId?: number;
    poFileLineId?: string;
  }) => any;
  onDelete: (selectedLine: POLines) => any;
  isLoading: boolean;
  editingLineId: string;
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
  productVariantId: line?.productVariant?.productVariantId,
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
  moqError: line?.moqError,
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
  poFileId,
  isEditable,
  modeOfOrder,
  onSave,
  onDelete,
  isLoading,
  editingLineId,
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
    if (status === 'MAPPED' || status === 'MAPPING') {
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
    return orderItems.map((item, index) => {
      const orderLine: EditLineData = {
        ...getPoFilteredObj(item),
      };
      const actionType_ = item?.productVariant?.sku
        ? item?.productVariant?.sku?.length > 0
          ? 'remapLine'
          : 'findProduct'
        : 'findProduct';

      return {
        sequence: item?.sequence?.toString()
          ? getSequence(item?.sequence, orderItems)
          : '-',
        skuCode: {
          title: item?.productVariant?.sku ?? '-',
          isHyperLink: true,
          textOverflowLimit: 30,
          navigate: () => {
            setIsOpen(true);
            item?.productVariant?.sku &&
              setSelectedProductId(item?.productVariant?.sku);
          },
        },

        coNo: item.erpOrderNumber ?? '-',
        dtProductTitle: (
          <TexWithTruncate
            title={item?.uploadedProductName ?? '-'}
            truncateValue={15}
          />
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
        orderedQty:
          item?.productVariantId === null ? (
            <span>-</span>
          ) : isEditable ? (
            <InputField
              theme={theme}
              initialVal={Number(item?.quantity) || 0}
              onChange={(index, val) => {
                onSave({
                  qty: val?.toString(),
                  productVariantId: item?.productVariantId || 0,
                  orderId: item?.orderId?.toString() || '',
                  orderLineId: item?.orderLineId,
                  poFileLineId: item?.poFileLineId,
                });
              }}
              key={index}
              disabled={isLoading && editingLineId === item?.poFileLineId}
              itemIndex={index}
            />
          ) : (
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                ...theme.fontConfig.regular,
              }}
            >
              {item?.quantity}
            </span>
          ),
        roundedAmount: item?.roundedAmount ?? '-',
        orderedAmt: getFormattedAmount(
          Number(item?.discountedLinePriceWithTax ?? '0')
        ),
        pts:
          item?.productVariantId === null ? (
            <span>-</span>
          ) : isEditable ? (
            <InputField
              prefix="₹ "
              theme={theme}
              initialVal={Number(item?.discountedUnitPrice) || 0}
              onChange={(index, val) => {
                onSave({
                  qty: item?.quantity?.toString() || '0',
                  productVariantId: item?.productVariantId || 0,
                  price: val,
                  orderId: item?.orderId?.toString() || '',
                  orderLineId: item?.orderLineId,
                  poFileLineId: item?.poFileLineId,
                });
              }}
              key={index}
              disabled={isLoading && editingLineId === item?.poFileLineId}
              itemIndex={index}
            />
          ) : (
            <span
              style={{
                display: 'flex',
                flexDirection: 'column',
                ...theme.fontConfig.regular,
              }}
            >
              {getFormattedAmount(Number(item?.discountedUnitPrice))}
            </span>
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
        actions:
          isLoading && editingLineId === item?.poFileLineId ? (
            <div style={{ padding: 2 }}>
              <LoadingSpinner size={'small'} />
            </div>
          ) : (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                maxHeight: 30,
              }}
            >
              {/* {renderConstance()}
              {renderSuccess()} */}
              {item?.poFileLineId && (
                <ReplaceProduct
                  currentLineData={orderLine}
                  parentListData={getPoFilteredList(data)}
                  poFileId={poFileId}
                  updateEditableData={(
                    actionType,
                    productVariantId,
                    updatedLineData,
                    poFileLineId
                  ) => {
                    onSave({
                      qty: updatedLineData?.minOrderQty?.toString() || '0',
                      productVariantId: updatedLineData?.productVariantId || 0,
                      orderId: item?.orderId?.toString() || '',
                      orderLineId: item?.orderLineId,
                      poFileLineId: item?.poFileLineId,
                    });
                  }}
                  isDraft={
                    item?.status === 'MAPPED' && _.isUndefined(item?.quantity)
                  }
                  modeOfOrder={modeOfOrder}
                  isMapped={
                    item?.productVariant?.sku
                      ? item?.productVariant?.sku?.length > 0
                      : false
                  }
                  fromPODetails={true}
                />
              )}

              <div
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  onDelete(item);
                }}
              >
                <Image
                  source={{ uri: SVGS.DeleteIcon, height: 28, width: 28 }}
                />
              </div>
            </View>
          ),
      };
    });
  };
  return (
    <View
      // @ts-ignore
      style={{ flex: 1, height: '90vh', zIndex: -1 }}
    >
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

const InputField = ({
  initialVal,
  prefix,
  onChange,
  theme,
  itemIndex,
  disabled,
}: // activeInput,
// activeInputType,
// setActiveRowInput,
// setActiveInputType,
{
  initialVal: number;
  prefix?: string;
  onChange: (index: number, val: number) => void;
  theme: Theme;
  itemIndex: number;
  disabled: boolean;
  // activeInput: boolean;
  // activeInputType: 'price' | 'quantity';
  // setActiveRowInput: (val: any) => any;
  // setActiveInputType: (val: any) => any;
}) => {
  const [val, setVal] = useState(
    initialVal !== undefined ? initialVal?.toString() : 0
  );
  const ref = useRef<HTMLInputElement>(null);

  // useEffect(() => {
  //   if (activeInput) {
  //     ref?.current?.focus();
  //     ref?.current?.select();
  //   }
  // }, [activeInput]);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        style={{
          display: 'flex',
          borderRadius: 4,
          borderWidth: 1,
          borderColor: `${theme.secondary}80`,
          // borderColor: activeInput ? '#0067FF' : `${theme.secondary}80`,
          borderStyle: 'solid',
          minWidth: 40,
          maxWidth: 80,
          alignItems: 'center',
        }}
        onClick={() => {
          // setActiveRowInput(itemIndex);
          // setActiveInputType(activeInputType);
        }}
      >
        {prefix && (
          <span
            style={{
              padding: 6,
              paddingRight: 0,
              fontSize: 14,
            }}
          >
            {prefix}
          </span>
        )}
        <input
          style={{
            border: 'none',
            textAlign: prefix ? 'left' : 'center',
            width: '100%',
            background: 'inherit',
            padding: 4,
            paddingTop: 6,
            paddingBottom: 6,
          }}
          disabled={disabled}
          ref={ref}
          onChange={(e) => {
            if (!_.isNaN(Number(e.target.value))) {
              setVal(e?.target.value);
            }
          }}
          onKeyDown={(e) => {
            if (
              (e.shiftKey && e.code === 'Tab') ||
              e.key === 'Tab' ||
              e.key === 'Enter'
            ) {
              e.preventDefault();
              const newVal = Number(val);
              if (initialVal !== undefined && initialVal !== newVal) {
                onChange(itemIndex, !_.isNaN(newVal) ? newVal : initialVal);
              }
            }
            // keyboardHandler(itemIndex, e);
          }}
          onBlur={() => {
            // setActiveRowInput(-1);
            // setActiveInputType(undefined);
            const newVal = Number(val);
            if (initialVal !== newVal) {
              onChange(itemIndex, !_.isNaN(newVal) ? newVal : initialVal);
            }
          }}
          value={val}
          key={itemIndex}
        />
      </div>
    </div>
  );
};

export default PoOrderDetailsList;
