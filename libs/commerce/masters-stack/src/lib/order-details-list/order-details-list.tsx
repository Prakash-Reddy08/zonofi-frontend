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
  OrderDetailsColumnKey,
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

    return orderItems.map((item) => {
      return {
        skuCode: {
          title: item?.productVariant?.sku ?? '-',
          image: (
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
          ),
          isHyperLink: true,
          navigate: () => {
            setIsOpen(true);
            setSelectedId(Number(item?.productVariant?.id));
          },
        },
        productTitle: {
          text: item?.productVariant?.translations[0]?.name,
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
        tax: `${getFormattedAmount(
          Number(item.linePriceWithTax) - Number(item.linePrice)
        )} ${
          item.taxLines && !_.isEmpty(item.taxLines)
            ? `(${item.taxLines[0]?.taxCategory})`
            : ''
        }`,
        orderedQty: item?.quantity,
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
    const columnKey: OrderDetailsColumnKey = 'skuCode';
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
      />
    </View>
  );
};

export default OrderDetailsList;
