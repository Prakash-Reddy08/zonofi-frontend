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
} from '@zonofi/shared';
import { Image, View, Text } from 'react-native';
import { LineData, OrderData } from '@zonofi/seller-rtk-store';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import { TouchableOpacity } from 'react-native-gesture-handler';
import _ from 'lodash';
import Popup from 'reactjs-popup';
import { ProtectedTouchableOpacity } from '@zonofi/seller-design-system';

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
}

interface QuantityInfo {
  uploadedQty: number;
  orderedQty: number;
  minOrderQty: number;
}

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
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const loggedInUserType = useGetLoggedInUserType();
  const isUserPermittedToCreateOrder = useGetIsUserPermitted(['order_write']);

  const getTitle = (mainText: string) =>
    mainText?.length > 20 ? (
      <CustomPopUp
        icon={
          <Text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              padding: 0,
              margin: 0,
              marginBottom: 3,
            }}
          >
            {titleTruncate(mainText ?? '-', 20)}
          </Text>
        }
        arrow={true}
        color={'#9399B0'}
        event={'hover'}
        content={
          <span
            style={{
              color: colors.white.color,
              ...theme.fontConfig.regular,
            }}
          >
            {mainText}
          </span>
        }
        padding={'10px'}
        border={{
          borderRadius: 3,
        }}
      />
    ) : (
      <Text
        style={{
          color: theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: 16,
          padding: 0,
          margin: 0,
          marginBottom: 3,
        }}
      >
        {mainText}
      </Text>
    );

  const renderProductQtyInfo = (quantityInfo: QuantityInfo) => {
    const { uploadedQty, minOrderQty, orderedQty } = quantityInfo;
    const systemModifiedQty =
      Math.ceil(uploadedQty / minOrderQty) * minOrderQty;
    const uploadedQuantity = uploadedQty > 0 ? uploadedQty : '-';
    if (orderedQty > systemModifiedQty || orderedQty < systemModifiedQty) {
      return (
        <TogglePopUp
          heading={Strings.ORDER_QUANTITY_MODIFIED}
          value={`Order quantity has been modified from ${uploadedQuantity} to ${orderedQty}.`}
          headingStyles={{ color: '#808285', fontSize: 10, marginTop: 6 }}
          color={'#4481B4'}
          contentStyles={{
            fontSize: 15,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            width: 240,
            marginTop: 8,
          }}
          iconStyles={{ marginRight: -15 }}
        />
      );
    } else if (systemModifiedQty > uploadedQty) {
      return (
        <TogglePopUp
          heading={Strings.ORDER_QUANTITY_MODIFIED}
          value={`The product failed to meet the minimum order quantity, as the system automatically adjusted the quantity from ${uploadedQuantity} to ${orderedQty}.`}
          headingStyles={{ color: '#808285', fontSize: 10, marginTop: 6 }}
          color={'#4481B4'}
          contentStyles={{
            fontSize: 15,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            width: 240,
            marginTop: 8,
          }}
          iconStyles={{ marginRight: -15 }}
        />
      );
    } else return null;
  };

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
      }}
      disabled={loggedInUserType === 'principal' || false}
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

    const lineData = orderItems.map((item) => {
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
        },
        dtProductTitle: getTitle(item?.uploadedProductName ?? '-'),
        productTitle: {
          text: getTitle(item?.productVariant?.translations[0]?.name ?? '-'),
          // <>
          //   {item?.productVariant?.translations[0]?.name?.length > 20 ? (
          //     <CustomPopUp
          //       icon={
          //         <p
          //           style={{
          //             fontSize: 16,
          //             color: theme.text.primary,
          //             fontFamily: theme.fontConfig.regular.fontFamily,
          //             padding: 0,
          //             margin: 0,
          //             marginBottom: 3,
          //           }}
          //         >
          //           {titleTruncate(
          //             item?.productVariant?.translations[0]?.name ?? '-',
          //             20
          //           )}
          //         </p>
          //       }
          //       arrow={true}
          //       color={'#9399B0'}
          //       event={'hover'}
          //       content={
          //         <span
          //           style={{
          //             color: colors.white.color,
          //             fontSize: 16,
          //             ...theme.fontConfig.regular,
          //           }}
          //         >
          //           {item?.productVariant?.translations[0]?.name}
          //         </span>
          //       }
          //       padding={'10px'}
          //       border={{
          //         borderRadius: 3,
          //       }}
          //     />
          //   ) : (
          //     item?.productVariant?.translations[0]?.name
          //   )}
          // </>
          promotionId:
            item?.promotionIds && !_.isEmpty(item?.promotionIds)
              ? Number(item?.promotionIds[0])
              : 0,
        },
        pts: getFormattedAmount(Number(item?.unitPrice)),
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
        orderedQty: (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.text.primary,
              }}
            >
              {item?.quantity}
            </Text>
            {response?.data?.poFile?.importSource !== 'manual' &&
              renderProductQtyInfo({
                orderedQty: item?.quantity,
                uploadedQty: item.uploadedQty ?? 0,
                minOrderQty: item?.minOrderQty ?? 0,
              })}
          </View>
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
    const temp = data?.map((x: any) => x?.id);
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

  if (!isUserPermittedToCreateOrder) {
    const newColumnConfigKeyValue: ColumnConfig = {
      ...columnConfig.skuCode,
      isCheckboxField: false,
    };
    const columnKey: CfaOrderDetailsDefaultColumnKey = 'skuCode';
    columnConfig[columnKey] = newColumnConfigKeyValue;
  }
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
    <View style={{ flex: 1, height: '90vh' }}>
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
