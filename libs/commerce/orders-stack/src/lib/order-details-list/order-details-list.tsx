import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  AllInclusiveTable,
  colors,
  ThemeContext,
  LoadingSpinner,
  Theme,
  CustomSvg,
  SHARED_SVGS,
} from '@zonofi/shared';
import { Image, View, Text } from 'react-native';
import {
  BeforeConfirmedOrderStatuses,
  EditLineData,
  LineData,
  useGetLoggedInUserType,
  ColumnConfig,
  ColumnKey,
  OrderStatusEnum,
} from '@zonofi/seller-rtk-store';
import { useGetIsUserPermitted, useReactTableCell } from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';
import _ from 'lodash';
import Popup from 'reactjs-popup';
import {
  ProtectedTouchableOpacity,
  TextWithOffer,
} from '@zonofi/seller-design-system';
import { TexWithTruncate } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { SVGS } from '@zonofi/commerce-design-system';
import { getFormattedAmount } from '@zonofi/common';

/* eslint-disable-next-line */

export interface OrderDetailsListProps {
  data: LineData[];
  response: any;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSelectedId: (id: number) => void;
  setIsOpen: (state: boolean) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate?: (id: number) => void;
  defaultSelectOrderItems: boolean;
  isEditable?: boolean;
  setData: (value: LineData[]) => void;
  poFileId: string;
  onSave: (updatedLine: {
    orderId?: string;
    qty: string;
    productVariantId: number;
    price?: number;
    orderLineId?: number;
    poFileLineId?: string;
    discount?: number;
    discountType?: 'direct' | 'percent';
  }) => any;
  onDelete: (selectedLine: LineData) => any;
  isLoading: boolean;
  editingLineId: number;
  replacingLine: LineData;
  setReplacingLine: (val: LineData) => any;
}

export interface activeEditLine {
  id: number;
  active: boolean;
  showCheckIcon: boolean;
}

const getFilteredObj = (line: LineData): EditLineData => ({
  sequence: line?.sequence,
  skuCode: line?.productVariant?.sku,
  uploadedProductName: line?.uploadedProductName,
  productTitle: {
    text: line?.productVariant?.translations[0]?.name,
    promotionId: line?.promotionIds?.length ? Number(line?.promotionIds[0]) : 0,
  },
  pts: Number(line?.unitPrice),
  uploadedQty: line?.uploadedQty,
  multiMapping: line?.isMultiMappingAvailable?.toString(),
  orderedAmt: Number(line?.proratedLinePriceWithTax),
  productVariantId: line?.productVariant?.id,
  id: line?.id,
  newQty: line?.quantity,
  orderLineId: line?.id,
  poFileLineId: line?.poFileLineId,
  isEdited: false,
  divisionId: line?.divisionId,
  divisionName: line?.divisionName,
  minOrderQty: line?.minOrderQty || 1,
  remapped: false,
  deleted: false,
  moqError: line?.moqError,
});

const getFilteredList = (lines: LineData[]): EditLineData[] => {
  const filteredList = lines?.map((item: LineData) => getFilteredObj(item));
  return filteredList;
};

export const OrderDetailsList: React.FC<OrderDetailsListProps> = ({
  data,
  response,
  selectedIds,
  setSelectedIds,
  setSelectedId,
  setIsOpen,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
  defaultSelectOrderItems,
  isEditable,
  setData,
  poFileId,
  onSave,
  onDelete,
  isLoading,
  editingLineId,
  replacingLine,
  setReplacingLine,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const loggedInUserType = useGetLoggedInUserType();
  const isUserPermittedToEditPrice = useGetIsUserPermitted(['sales_order_price_edit'])
  const [openReplaceDropdown, setOpenReplaceDropdown] = useState(false);
  const [activeRow, setActiveRow] = useState<number>(0);
  const [activeInputType, setActiveInputType] = useState<'price' | 'quantity'>(
    'price'
  );

  const [isActiveEditLine, setIsActiveEditLine] = useState<activeEditLine>({
    id: 0,
    active: false,
    showCheckIcon: false,
  });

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

  const checkboxDisable = (item: LineData) => {
    if (
      (loggedInUserType === 'cfa' || loggedInUserType === 'principal') &&
      item?.erpOrderNumber
    ) {
      return true;
    }
    return false;
  };

  const getEditStyles = (confirm: () => void) => (
    <div
      onClick={() => confirm()}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginRight: 4,
        cursor: 'pointer',
        maxHeight: 35,
      }}
    >
      <Icon
        name="checkcircle"
        type="antdesign"
        size={20}
        color={theme?.enableEdit ? colors?.manatee.color : '#4481B4'}
        style={{ marginLeft: 0 }}
      />
      <Text
        style={{
          color: theme?.enableEdit ? colors?.manatee.color : '#4481B4',
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: 12,
          marginTop: 1,
        }}
      >
        Confirm
      </Text>
    </div>
  );

  const renderImage = (item: LineData) => (
    <ProtectedTouchableOpacity
      permissions={['order_write']}
      onPress={() => {
        selectedIds?.includes(item?.id)
          ? setSelectedIds(selectedIds.filter((x) => x !== item?.id))
          : setSelectedIds([...selectedIds, item?.id]);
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
          uri: selectedIds?.includes(item?.id)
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

  const getRowCellDataMap = (orderItems: LineData[]) => {
    const popupRef = useRef() as any;
    const [openModal, setOpenModal] = useState({ open: false, id: '' });

    const renderinvoiceNumbers = (invoiceNumberList: string[], id: string) => {
      return invoiceNumberList?.length > 0 ? (
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text
            style={{
              fontSize: 14,
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              marginRight: 3,
            }}
          >
            {invoiceNumberList[0]}
          </Text>
          {invoiceNumberList?.length > 1 && (
            <TouchableOpacity>
              <Popup
                ref={popupRef}
                trigger={
                  <View>
                    <Text
                      style={[
                        {
                          fontSize: 13,
                          padding: 3,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          color: theme.enableEdit
                            ? colors.manatee.color
                            : '#4481B4',
                          textDecorationLine: 'underline',
                          textDecorationColor: '#4481B4',
                        },
                      ]}
                    >
                      {`+ ${invoiceNumberList.length - 1}`}
                    </Text>
                  </View>
                }
                open={openModal.open && openModal.id === id}
                onOpen={() => setOpenModal({ open: true, id })}
                on={['focus', 'hover']}
                onClose={() => setOpenModal({ open: false, id: '' })}
                position={['bottom left', 'bottom center']}
                contentStyle={{ zIndex: 420000 }}
              >
                <View
                  style={{
                    backgroundColor: theme?.menu?.background,
                    borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
                    height: 'auto',
                    width: 'auto',
                    shadowColor: '#00000029',
                    shadowOffset: {
                      width: 0,
                      height: 3,
                    },
                    flexDirection: 'column',
                    shadowOpacity: 0.6,
                    shadowRadius: 6,
                    padding: 8,
                    borderRadius: 8,
                  }}
                >
                  {invoiceNumberList?.map((x) => (
                    <Text
                      style={[
                        {
                          fontSize: 12,
                          color: theme.text.primary,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          marginBottom: 4,
                        },
                      ]}
                    >
                      {x}
                    </Text>
                  ))}
                </View>
              </Popup>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        '-'
      );
    };

    return orderItems.map((item, index) => {
      const orderLine: EditLineData = {
        ...getFilteredObj(item),
        newQty:
          isActiveEditLine?.id === item?.id && isActiveEditLine?.active
            ? item?.updatedQty ?? item?.quantity
            : item?.quantity,
      };
      console.log(
        response,
        [
          OrderStatusEnum.ADDING_ITEMS,
          OrderStatusEnum.DRAFT,
          OrderStatusEnum.SUBMITTED,
          OrderStatusEnum.SUBMITTED_BY_CUSTOMER,
        ].includes(response?.data?.status),
        'ORDER DETAILS LIST STATUS'
      );

      const isLineDiscountApplied = Number(item?.lineDiscount?.discount) > 0;

      console.log(
        isLineDiscountApplied,
        'isLineDiscountApplied',
        item?.lineDiscount,
        Number(item?.lineDiscount?.discount)
      );

      return {
        sequence: {
          title:
            item?.sequence === 0
              ? item?.sequence + 1
              : item?.sequence
              ? item?.sequence + 1
              : index + 1,
          image: renderImage(item),
          isHyperLink: false,
          alignment: 'flex-end',
        },
        skuCode: {
          title: item?.productVariant?.sku ?? '-',
          image:
            response?.data?.poFile?.importSource === 'manual' &&
            renderImage(item),
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            setSelectedId(Number(item?.productVariant?.id));
          },
          textOverflowLimit: 30,
        },
        dtProductTitle: (
          <TexWithTruncate title={item?.uploadedProductName ?? '-'} />
        ),
        productTitle: (
          <TextWithOffer
            discountDetails={
              BeforeConfirmedOrderStatuses.includes(response?.data?.status) &&
              item?.productVariant?.id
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
                qty: item?.quantity?.toString() || '0',
                productVariantId: item?.productVariant?.id || 0,
                orderId: item?.orderId?.toString() || '',
                // orderLineId: item?.id,
                // poFileLineId: item?.poFileLineId,
                discount,
                discountType,
              });
            }}
            text={item?.productVariant?.translations[0]?.name ?? '-'}
            promotionId={
              item?.promotionIds && !_.isEmpty(item?.promotionIds)
                ? Number(item?.promotionIds[0])
                : 0
            }
            textOverflowLimit={17}
          />
        ),
        pts:
          item?.productVariant?.id === null ? (
            <span>-</span>
          ) : isUserPermittedToEditPrice ? (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <InputField
                prefix="₹ "
                theme={theme}
                initialVal={Number(item?.discountedUnitPrice) || 0}
                onChange={(index, val) => {
                  onSave({
                    qty: item?.quantity?.toString(),
                    productVariantId: item?.productVariant?.id,
                    price: val,
                    orderId: item?.orderId?.toString() || '',
                  });
                }}
                key={index}
                disabled={
                  (isLoading && editingLineId === item?.productVariant?.id) ||
                  isLineDiscountApplied
                }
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
        tax: (
          <View style={{ flexDirection: 'column', alignItems: 'flex-end' }}>
            <Text
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
                fontSize: 16,
              }}
            >
              {getFormattedAmount(
                Number(item.linePriceWithTax) - Number(item.linePrice)
              )}
            </Text>
            <Text
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
                fontSize: 14,
              }}
            >
              {item.taxLines && !_.isEmpty(item.taxLines)
                ? `(${item.taxLines[0]?.taxCategory})`
                : ''}
            </Text>
          </View>
        ),
        uploadedQty: item.uploadedQty
          ? item.uploadedQty > 0
            ? item.uploadedQty
            : '-'
          : '-',
        orderedQty:
          item?.productVariant?.id === null ? (
            <span>-</span>
          ) : isEditable ? (
            <InputField
              theme={theme}
              initialVal={Number(item?.quantity) || 0}
              onChange={(index, val) => {
                onSave({
                  qty: val?.toString(),
                  productVariantId: item?.productVariant?.id,
                  orderId: item?.orderId?.toString() || '',
                });
              }}
              key={index}
              disabled={isLoading && editingLineId === item?.productVariant?.id}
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
        orderedAmt: getFormattedAmount(Number(item?.proratedLinePriceWithTax)),
        invoicedQty: item?.invoiceLineSummary?.totalQty || 0,
        invoicedAmt: getFormattedAmount(
          Number(item?.invoiceLineSummary?.totalAmount)
        ),
        orderSaving: `${getFormattedAmount(
          Number(item?.linePrice) - Number(item?.discountedLinePrice)
        )}`,
        invoicedValue: getFormattedAmount(
          Number(item?.invoiceLineSummary?.totalAmount)
        ),
        actions:
          isLoading && editingLineId === item?.productVariant?.id ? (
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
        fulfilledOrderQuantity: item?.invoiceLineSummary?.totalQty || '-',
        fulfilledOrderValue: getFormattedAmount(
          Number(item?.invoiceLineSummary?.totalAmount)
        ),
        erpOrderNumber: item?.erpOrderNumber,
        bouncedOrderQuantity:
          response?.data?.status?.toLowerCase() === 'billed'
            ? item?.quantity - (item?.invoiceLineSummary?.totalQty || 0)
            : '-',
        bouncedOrderValue:
          response?.data?.status?.toLowerCase() === 'billed'
            ? getFormattedAmount(
                (item?.quantity - (item?.invoiceLineSummary?.totalQty || 0)) *
                  Number(item?.unitPrice)
              )
            : '-',
        recommendedOrderValue: '-',
        scheme: '-',
        CO: item?.erpOrderNumber,
        division: item?.divisionName,
        headerDivision: item?.orderLineMetaData?.headDivisonName,
        cfaName: item?.orderLineMetaData?.cfa,
        actualNumberOfPlacedItems: item?.quantity || '-',
        actualValueOfPlacedItems: getFormattedAmount(
          Number(item?.quantity) * Number(item?.unitPrice)
        ),
        multiMapping: item?.isMultiMappingAvailable?.toString(),
        invoiceNumber: renderinvoiceNumbers(
          item?.invoiceLineSummary?.invoiceLines?.map((x) => x.invoiceNumber),
          item?.id?.toString()
        ),
        numberOfFulfilledItems: item?.invoiceLineSummary?.invoicedItem || '-',
        numberOfBouncedItems:
          response?.data?.status?.toLowerCase() === 'billed'
            ? item?.quantity - (item?.invoiceLineSummary?.totalQty || 0)
            : '-',
        valueOfBouncedItems:
          response?.data?.status?.toLowerCase() === 'billed'
            ? getFormattedAmount(
                (item?.quantity - (item?.invoiceLineSummary?.totalQty || 0)) *
                  Number(item?.unitPrice)
              )
            : '-',
      };
    });
  };

  const selectAllRows = () => {
    let temp = [];
    if (loggedInUserType === 'principal' || loggedInUserType === 'cfa') {
      temp = data?.filter((y) => !y.erpOrderNumber)?.map((x: any) => x?.id);
    } else {
      temp = data?.map((x: any) => x?.id);
    }
    if (selectedIds?.length !== 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(temp);
    }
  };

  useEffect(() => {
    if (defaultSelectOrderItems) {
      selectAllRows();
    }
  }, [defaultSelectOrderItems]);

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
    () => {},
    checkboxData
  );

  return (
    <View
      // @ts-ignore
      style={{ flex: 1, height: '90vh' }}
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
          borderColor:
            activeInput && !disabled ? '#0067FF' : `${theme.secondary}80`,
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

export default OrderDetailsList;
