import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ThemeContext,
  LoadingSpinner,
  Theme,
  CustomSvg,
  SHARED_SVGS,
} from '@zonofi/shared';
import { View, Image } from 'react-native';
import {
  EditLineData,
  BeforeConfirmedOrderStatuses,
  POLines,
  ColumnConfig,
  ColumnKey,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  useReactTableCell,
  useGetIsUserPermitted,
} from '@zonofi/seller-utilities';
import { isArray } from 'lodash';
import _ from 'lodash';
import { TexWithTruncate } from '@zonofi/shared';
import {
  ProtectedTouchableOpacity,
  TextWithOffer,
} from '@zonofi/seller-design-system';
import { ReplaceProduct } from '../replace-product/replace-product';
import { getFormattedAmount } from '@zonofi/common';
import { OrderStatusTags } from '@zonofi/commerce-common';
import { i18nService } from '@zonofi/i18n';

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
    orderId?: string;
    qty: number;
    productVariantId: number;
    price?: number;
    orderLineId?: number;
    poFileLineId?: string;
    discount?: number;
    discountType?: 'direct' | 'percent';
  }) => any;
  onDelete: (selectedLine: POLines) => any;
  isLoading: boolean;
  editingLineId: string;
  replacingLine: POLines;
  setReplacingLine: (val: POLines) => any;
  selectedIds: string[];
  setSelectedIds: (ids: string[]) => void;
  status: string;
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
  segments: line?.productVariant?.segments ?? [],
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
  replacingLine,
  setReplacingLine,
  selectedIds,
  setSelectedIds,
  status,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const loggedInUserType = useGetLoggedInUserType();

  const [openReplaceDropdown, setOpenReplaceDropdown] = useState(false);
  const isUserPermittedToWrite = useGetIsUserPermitted([
    'sales_order_price_edit',
  ]);
  const [activeRow, setActiveRow] = useState<number>(0);
  const [activeInputType, setActiveInputType] = useState<'price' | 'quantity'>(
    'price'
  );

  const keyboardHandler = (itemIndex: number, event: KeyboardEvent) => {
    if (event.shiftKey && event.code === 'Tab') {
      event.preventDefault();
      if (activeInputType === 'price' && itemIndex !== 0) {
        const nextIndex = itemIndex - 1;
        setActiveRow(nextIndex);
        setActiveInputType('quantity');
      } else {
        setActiveInputType('price');
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      if (activeInputType === 'quantity' && itemIndex !== data?.length - 1) {
        const nextIndex = itemIndex + 1;
        setActiveRow(nextIndex);
        setActiveInputType('price');
      } else {
        setActiveInputType('quantity');
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (itemIndex === 0) {
        return;
      }
      const nextIndex = itemIndex - 1;
      setActiveRow(nextIndex);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (itemIndex === data?.length - 1) {
        return;
      }
      const nextIndex = itemIndex + 1;
      setActiveRow(nextIndex);
    } else if (event.key === 'Delete') {
      const item = data?.[activeRow];
      onDelete(item);
    } else if (event.code === 'KeyR') {
      event.preventDefault();
      setOpenReplaceDropdown(true);
      const item = data?.[activeRow];
      setReplacingLine(item);
    } else if (event.ctrlKey && event.code === 'KeyF') {
      event.preventDefault();

      setActiveRow(-1);
      setActiveInputType('price');
    }
  };

  const renderStatus = (status: string) => {
    if (status === 'MAPPED' || status === 'MAPPING') {
      return 'MAPPED';
    } else {
      return status;
    }
  };

  const checkboxDisable = (item: POLines) => {
    if (
      (loggedInUserType === 'cfa' || loggedInUserType === 'principal') &&
      item?.erpOrderNumber
    ) {
      return true;
    }
    return false;
  };

  const renderImage = (item: POLines) => (
    <ProtectedTouchableOpacity
      permissions={['order_write']}
      onPress={() => {
        selectedIds?.includes(item?.poFileLineId ?? '')
          ? setSelectedIds(
              selectedIds.filter((x) => x !== item?.poFileLineId ?? '')
            )
          : setSelectedIds([...selectedIds, item?.poFileLineId ?? '']);
      }}
      style={{
        paddingRight: 20,
        paddingLeft: 5,
        opacity: checkboxDisable(item) ? 0.5 : 1,
      }}
      disabled={checkboxDisable(item)}
    >
      <Image
        source={{
          uri: selectedIds?.includes(item?.poFileLineId ?? '')
            ? SVGS.Checked
            : SVGS.DefaultCheck,
        }}
        style={{
          height: 15,
          width: 15,
        }}
      />
    </ProtectedTouchableOpacity>
  );

  const getSequence = (sequenceNumber: any, array: POLines[]) => {
    const sequence = Number(sequenceNumber);
    const isZero = array.find((item: any) => item.sequence === 0);
    if (isZero) {
      return sequence + 1;
    }
    return sequence;
  };
  const isZeroSequence = useMemo(
    () => data?.find((item) => item.sequence === 0),
    [data]
  );
  const getRowCellDataMap = (orderItems: POLines[]) => {
    return orderItems.map((item, index) => {
      const orderLine: EditLineData = {
        ...getPoFilteredObj(item),
      };

      const sequenceNumber = (
        item?.sequence && isZeroSequence
          ? item?.sequence + 1
          : item?.sequence
          ? item?.sequence
          : index + 1
      )?.toString();

      const isLineDiscountApplied = Number(item?.lineDiscount?.discount) > 0;

      return {
        sequence:
          loggedInUserType === 'distributor' ||
          isEditable ||
          loggedInUserType === 'sales'
            ? sequenceNumber
            : {
                title: sequenceNumber,
                image: renderImage(item),
                isHyperLink: false,
                alignment: 'flex-end',
              },
        skuCode: {
          title: item?.productVariant?.sku ?? '-',
          isHyperLink: true,
          textOverflowLimit: 30,
          navigate: () => {
            setIsOpen(true);
            item?.productVariant?.productVariantId &&
              setSelectedProductId(
                item?.productVariant?.productVariantId.toString()
              );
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
            segments={item?.productVariant?.segments ?? []}
            facets={item?.productVariant?.facetValues || []}
            discountDetails={
              //@ts-ignore
              item?.productVariantId &&
              //@ts-ignore
              BeforeConfirmedOrderStatuses.includes(status)
                ? {
                    oldPrice: Number(item?.unitPrice) || 0,
                    newPrice: Number(item?.discountedUnitPrice) || 0,
                    quantity: item?.quantity || 0,
                    discount: Number(item?.discount) || 0,
                    lineDiscount: item?.lineDiscount,
                  }
                : undefined
            }
            updateDiscount={({ discountType, discount }) => {
              setReplacingLine(item);

              onSave({
                qty: item?.quantity || 0,
                productVariantId: item?.productVariantId || 0,
                orderId: item?.orderId?.toString() || '',
                // orderLineId: item?.orderLineId,
                // poFileLineId: item?.poFileLineId,
                discount,
                discountType,
              });
            }}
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
                  qty: val,
                  productVariantId: item?.productVariantId || 0,
                  orderId: item?.orderId?.toString() || '',
                  orderLineId: item?.orderLineId,
                  poFileLineId: item?.poFileLineId,
                });
              }}
              key={index}
              disabled={isLoading && editingLineId === item?.poFileLineId}
              itemIndex={index}
              activeInput={
                activeRow === index && activeInputType === 'quantity'
              }
              activeInputType={'quantity'}
              setActiveInputType={setActiveInputType}
              setActiveRow={setActiveRow}
              keyboardHandler={keyboardHandler}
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
          ) : isEditable && isUserPermittedToWrite ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: 20,
              }}
            >
              <InputField
                prefix={i18nService.getCurrencySymbol()}
                theme={theme}
                initialVal={i18nService.convertToMajorCurrency(
                  Number(item?.discountedUnitPrice) || 0
                )}
                onChange={(index, val) => {
                  onSave({
                    qty: item?.quantity || 0,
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
                activeInput={activeRow === index && activeInputType === 'price'}
                activeInputType={'price'}
                setActiveInputType={setActiveInputType}
                setActiveRow={setActiveRow}
                keyboardHandler={keyboardHandler}
              />
              <span
                style={{
                  textDecorationLine: 'line-through',
                  opacity: 0.7,
                  ...theme.fontConfig.regular,
                  color: '#808285',
                  fontSize: 12,
                  marginTop: 2,
                  visibility: isLineDiscountApplied ? 'visible' : 'hidden',
                }}
              >
                {getFormattedAmount(Number(item?.unitPrice) || 0)}
              </span>
            </div>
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
            <div style={{ paddingTop: 2 }}>
              <LoadingSpinner size={'small'} />
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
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
                    setReplacingLine(item);
                    onSave({
                      qty: updatedLineData?.minOrderQty || 0,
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
                  openDropdown={
                    replacingLine?.poFileLineId === item?.poFileLineId &&
                    openReplaceDropdown
                  }
                  onCloseDropdown={() => setOpenReplaceDropdown(false)}
                />
              )}

              <div
                style={{
                  cursor: orderItems.length === 1 ? 'not-allowed' : 'pointer',
                }}
                onClick={() => {
                  orderItems.length !== 1 && onDelete(item);
                }}
              >
                <CustomSvg
                  svg={SVGS.DeleteIcon}
                  height={28}
                  width={28}
                  colors={{}}
                />
              </div>
            </div>
          ),
      };
    });
  };

  const selectAllRows = () => {
    let temp = [];
    if (loggedInUserType === 'principal' || loggedInUserType === 'cfa') {
      temp = data
        ?.filter((y) => !y.erpOrderNumber)
        ?.map((x) => x?.poFileLineId || '');
    } else {
      temp = data?.map((x) => x?.poFileLineId || '');
    }
    if (selectedIds?.length !== 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(temp);
    }
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedIds?.length === data?.length
          ? SVGS.Checked
          : SVGS.Neutral
        : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      selectAllRows();
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate,
    checkboxData
  );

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
        currentActiveIndex={activeRow}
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
  activeInput,
  activeInputType,
  setActiveRow,
  setActiveInputType,
  keyboardHandler,
}: {
  initialVal: number;
  prefix?: string;
  onChange: (index: number, val: number) => void;
  theme: Theme;
  itemIndex: number;
  disabled: boolean;
  activeInput: boolean;
  activeInputType: 'price' | 'quantity';
  setActiveRow: (val: any) => any;
  setActiveInputType: (val: any) => any;
  keyboardHandler: (itemIndex: number, e: any) => any;
}) => {
  const [val, setVal] = useState(
    initialVal !== undefined ? initialVal?.toString() : 0
  );
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (activeInput) {
      ref?.current?.focus();
      ref?.current?.select();
    }
  }, [activeInput]);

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
          borderColor: activeInput ? '#0067FF' : `${theme.secondary}80`,
          borderStyle: 'solid',
          minWidth: 40,
          maxWidth: 80,
          alignItems: 'center',
        }}
        onClick={() => {
          setActiveRow(itemIndex);
          setActiveInputType(activeInputType);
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
            keyboardHandler(itemIndex, e);
          }}
          onBlur={() => {
            setActiveRow(-1);
            setActiveInputType(undefined);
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
