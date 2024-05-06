import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { SVGS } from '../../../../design-system/src/lib/assets';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
  CustomPopUp,
  titleTruncate,
  colors,
  ThemeContext,
  CfaOrderDetailsDefaultColumnKey,
  TogglePopUp,
  Strings,
  ProductQuantityInfo,
  getConfigValue,
  Environment,
  LoadingSpinner,
} from '@zonofi/shared';
import { Image, View, Text } from 'react-native';
import { EditLineData, LineData, OrderData } from '@zonofi/seller-rtk-store';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';
import _, { set } from 'lodash';
import Popup from 'reactjs-popup';
import {
  ProtectedTouchableOpacity,
  TextWithOffer,
} from '@zonofi/seller-design-system';
import { TexWithTruncate } from '@zonofi/shared';
import { ReplaceProduct } from '../replace-product/replace-product';
import Icon from 'react-native-easy-icon';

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
  updateEditableData: (
    actionType: string,
    productVariantId: number,
    updatedLineData?: EditLineData
  ) => void;
  saveChangesResponse: any;
}

export interface QuantityInfo {
  uploadedQty: number;
  orderedQty: number;
  minOrderQty: number;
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

export const getFilteredList = (lines: LineData[]): EditLineData[] => {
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
  updateEditableData,
  poFileId,
  saveChangesResponse,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const loggedInUserType = useGetLoggedInUserType();

  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const [isActiveEditLine, setIsActiveEditLine] = useState<activeEditLine>({
    id: 0,
    active: false,
    showCheckIcon: false,
  });

  const checkboxDisable = (item: any) => {
    if (loggedInUserType === 'principal') {
      return true;
    }
    if (isZonoDigital && loggedInUserType === 'cfa' && item?.erpOrderNumber) {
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

  React.useEffect(() => {
    if (saveChangesResponse?.isSuccess) {
      setIsActiveEditLine({ ...isActiveEditLine, showCheckIcon: true });
      setTimeout(() => {
        setIsActiveEditLine({ id: 0, active: false, showCheckIcon: false });
      }, 2000);
    }
  }, [saveChangesResponse]);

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

    const lineData = orderItems.map((item) => {
      let discount = false;
      const discountedPrice = Number(item?.discountedUnitPrice);
      if (Number(item?.unitPrice) !== discountedPrice) {
        discount = true;
      }

      const orderLine: EditLineData = {
        ...getFilteredObj(item),
        newQty:
          isActiveEditLine?.id === item?.id && isActiveEditLine?.active
            ? item?.updatedQty ?? item?.quantity
            : item?.quantity,
      };

      return {
        sequence: {
          title:
            item?.sequence === 0
              ? item?.sequence + 1
              : item?.sequence
              ? item?.sequence + 1
              : '-',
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
            text={item?.productVariant?.translations[0]?.name ?? '-'}
            promotionId={
              item?.promotionIds && !_.isEmpty(item?.promotionIds)
                ? Number(item?.promotionIds[0])
                : 0
            }
            textOverflowLimit={17}
          />
        ),
        pts: discount ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
            }}
          >
            <span>{getFormattedAmount(discountedPrice || 0)}</span>
            <span style={{ textDecorationLine: 'line-through', opacity: 0.7 }}>
              {getFormattedAmount(Number(item?.unitPrice) || 0)}
            </span>
          </div>
        ) : (
          <span>{getFormattedAmount(Number(item?.unitPrice) || 0)}</span>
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
        orderedQty: {
          product: orderLine,
          productInOrder: orderLine,
          setOrderData: (
            actionType: string,
            productVariantId: number,
            updatedLineData?: EditLineData
          ) => {
            if (actionType === 'deleteLine') {
              if (data?.length > 1) {
                updateEditableData(
                  actionType,
                  productVariantId,
                  updatedLineData
                );
              }
            } else {
              updateEditableData(actionType, productVariantId, updatedLineData);
            }
          },
          showDelete: false,
          editable:
            isEditable &&
            isActiveEditLine?.id === item?.id &&
            isActiveEditLine?.active,
          showInfo: response?.data?.poFile?.importSource !== 'manual',
        },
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
        actions: isEditable ? (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            {saveChangesResponse?.isLoading
              ? isActiveEditLine?.id === item?.id && (
                  <LoadingSpinner
                    size={'small'}
                    color={'#6BBE4D'}
                    containerStyle={{ marginRight: 4 }}
                  />
                )
              : isActiveEditLine?.id === item?.id &&
                isActiveEditLine?.active &&
                !isActiveEditLine?.showCheckIcon &&
                item?.quantity !== item?.updatedQty &&
                getEditStyles(() => {
                  updateEditableData(
                    'saveChangesLine',
                    item?.productVariant?.id,
                    orderLine
                  );
                })}

            {saveChangesResponse?.isSuccess &&
              isActiveEditLine?.id === item?.id &&
              isActiveEditLine?.active &&
              isActiveEditLine?.showCheckIcon && (
                <Icon
                  name="checkcircle"
                  type="antdesign"
                  size={20}
                  color={theme?.enableEdit ? colors?.manatee.color : '#6BBE4D'}
                  style={{ marginLeft: 0, marginRight: 4 }}
                />
              )}
            {isActiveEditLine?.id === item?.id && isActiveEditLine?.active ? (
              <>
                {response?.data?.poFile?.importSource !== 'manual' &&
                  item?.poFileLineId && (
                    <ReplaceProduct
                      currentLineData={orderLine}
                      parentListData={getFilteredList(data)}
                      poFileId={poFileId}
                      updateEditableData={updateEditableData}
                    />
                  )}
                {data?.length > 1 && (
                  <div
                    style={{ cursor: 'pointer' }}
                    onClick={() => {
                      updateEditableData(
                        'deleteLine',
                        item?.productVariant?.id,
                        orderLine
                      );
                    }}
                  >
                    <Image
                      source={{ uri: SVGS.DeleteIcon, height: 28, width: 28 }}
                    />
                  </div>
                )}
              </>
            ) : (
              <div
                style={{ cursor: 'pointer', marginRight: 6 }}
                onClick={() => {
                  setIsActiveEditLine({
                    id: item?.id,
                    active: true,
                    showCheckIcon: false,
                  });
                  const resetData = data?.map((x) =>
                    x?.id === item?.id ? { ...x, updatedQty: x?.quantity } : x
                  );
                  setData(resetData);
                }}
              >
                <SVGS.Pencil />
              </div>
            )}
          </View>
        ) : null,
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

    return lineData;
  };

  const selectAllRows = () => {
    if (loggedInUserType === 'principal') {
      return;
    }
    let temp = [];
    if (isZonoDigital && loggedInUserType === 'cfa') {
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
    SVGS.SortIcon,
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

export default OrderDetailsList;
