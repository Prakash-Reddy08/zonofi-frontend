import React, { useContext, useEffect, useState } from 'react';
import moment from 'moment';
import _ from 'lodash';

import {
  ActivityIndicator,
  Pressable,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';

import {
  areNil,
  colors,
  fontConfig,
  AllInclusiveTable,
  ReactTable,
  SchemeTypes,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import {
  ErrorVariants,
  OrderLine,
  Scheme,
  dispatch,
  getActiveOrderLines,
  getPrincipalWorkspaceDetails,
  showToast,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import EasyIcon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { Tooltip } from '@mui/material';
import Icon from 'react-native-easy-icon';
import { SVGS as sellerSVGS } from 'libs/seller/components/src/lib/Assets';
import { SVGS } from '@zonofi/commerce-design-system';
import AddToCart from '../add-to-cart/add-to-cart';
import { widthPercentageToDP } from 'react-native-responsive-screen';

interface SchemeListProps {
  schemes: Scheme[];
  onOpenDrawer: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  isFilterSelected: boolean;
}

interface ProductQnty {
  id: number;
  quantity?: number;
  baseUom: string;
  minOrderQty: number;
  maxOrderQty: number;
}

export const schemeStatus = (
  startAt: Date | string,
  endAt: Date | string,
  containerStyle: boolean
) => {
  return (
    <View>
      <Tooltip
        title={
          moment(startAt).isAfter(moment())
            ? `Starts on ${moment(startAt).format('Do MMMM YYYY')}`
            : moment(endAt).isBefore(moment())
            ? `Expired on ${moment(endAt).format('Do MMMM YYYY')}`
            : `${moment(startAt).format('Do MMMM')} - ${moment(endAt).format(
                'Do MMMM YYYY'
              )}`
        }
        placement="bottom"
        arrow={true}
      >
        <View
          style={{
            backgroundColor: moment(startAt).isAfter(moment())
              ? '#99c9f0'
              : moment(endAt).isBefore(moment())
              ? '#F2c9c7'
              : '#Dffffb',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 4,
            paddingHorizontal: 3,
            paddingVertical: 2,
            width: '5vw',
          }}
        >
          {!containerStyle && (
            <View style={{ marginRight: 2 }}>
              {moment(startAt).isAfter(moment()) ? (
                <Image
                  source={{ uri: SVGS.CommingSoon }}
                  style={{ height: 16, width: 16 }}
                />
              ) : moment(endAt).isBefore(moment()) ? (
                <Image
                  source={{ uri: SVGS.Expired }}
                  style={{ height: 16, width: 16 }}
                />
              ) : (
                <Image
                  source={{ uri: SVGS.Active }}
                  style={{ height: 16, width: 16 }}
                />
              )}
            </View>
          )}
          <p
            style={{
              fontFamily: 'sans-serif',
              fontSize: 10,
              fontWeight: '600',
              color: moment(startAt).isAfter(moment())
                ? '#4481B4'
                : moment(endAt).isBefore(moment())
                ? '#e6564c'
                : '#4f9e52',
              margin: 0,
              padding: 0,
            }}
          >
            {moment(startAt).isAfter(moment())
              ? 'COMING SOON'
              : moment(endAt).isBefore(moment())
              ? 'EXPIRED'
              : 'ACTIVE'}
          </p>
        </View>
      </Tooltip>
    </View>
  );
};

export const SchemesList: React.FC<SchemeListProps> = ({
  schemes,
  onOpenDrawer,
  selectedIds,
  setSelectedIds,
  setSortBy,
  sortDirection,
  setSortDirection,
  isFilterSelected,
}) => {
  const isCfa = true;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';

  const isSelected = (id: any) => {
    return selectedIds?.includes(id);
  };

  const tableHeader = (headerText: string) => {
    const paddingLeft = headerText === 'Scheme Code' ? 10 : 0;
    const sortByList = ['Min Qty', 'Discount', 'Free Qty', 'PTS'];
    const selectAll = headerText === 'Scheme Code';
    const numberList = ['PTS', 'Free Qty', 'Min Qty', 'Discount'];
    let justifyContent = numberList.includes(headerText)
      ? 'flex-end'
      : 'flex-start';
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          paddingLeft: paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: '14px',
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
            // textAlign: textAlign,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                }}
              >
                {headerText}
                <img
                  src={SVGS.SortIcon}
                  style={{ marginLeft: 7 }}
                  onClick={() => {
                    if (headerText === 'PTS') {
                      setSortBy('ProductPrice');
                    } else if (headerText === 'Min Qty') {
                      setSortBy('minimumQty');
                    } else if (headerText === 'Free Qty') {
                      setSortBy('freeQty');
                    } else if (headerText === 'Discount') {
                      setSortBy('discount');
                    }
                    if (sortDirection === 'ASC') {
                      setSortDirection('DESC');
                    } else {
                      setSortDirection('ASC');
                    }
                  }}
                />
              </div>
            </>
          ) : (
            <>
              {!selectAll ? (
                <>{headerText}</>
              ) : (
                <>
                  {!editIcon && !isCfa ? (
                    <>
                      <img
                        src={
                          selectedIds?.length > 0
                            ? selectedIds?.length === schemes?.length
                              ? SVGS.Checked
                              : SVGS.Neutral
                            : SVGS.DefaultCheck
                        }
                        style={{ paddingRight: 20 }}
                        onClick={() => {
                          let temp = schemes?.map((x: any) => x?.id);
                          if (selectedIds?.length !== 0) {
                            setSelectedIds([]);
                          } else {
                            setSelectedIds(temp);
                          }
                        }}
                      />
                      {headerText}
                    </>
                  ) : (
                    <>{headerText}</>
                  )}
                </>
              )}
            </>
          )}
        </p>
      </div>
    );
  };

  const getSvgComponent = (icon: string) => {
    return (
      <img
        alt={icon}
        src={icon}
        style={{
          marginLeft: '5px',
          alignSelf: 'center',
          width: 20,
          height: 20,
        }}
      />
    );
  };

  const columnData = [
    {
      id: 'Scheme Code',
      header: () => {
        return tableHeader('Scheme Code');
      },
      cell: ({ row }: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
              paddingLeft: 10,
            }}
          >
            {!editIcon && !isCfa && (
              <img
                src={
                  isSelected(row?.original?.id)
                    ? SVGS.Checked
                    : SVGS.DefaultCheck
                }
                style={{ paddingLeft: 2 }}
                onClick={() => {
                  if (!selectedIds?.includes(row?.original?.id)) {
                    setSelectedIds([...selectedIds, row?.original?.id]);
                  } else {
                    setSelectedIds(
                      selectedIds.filter(
                        (number) => number !== row?.original?.id
                      )
                    );
                  }
                }}
              />
            )}
            <View style={{ flexDirection: 'column', }}>
              <p
                style={{
                  fontSize: 14,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.table.underline,
                  textDecoration: 'underline',
                  paddingLeft: !editIcon ? 15 : 0,
                }}
                onClick={() => {
                  onOpenDrawer(row.original?.id);
                }}
              >
                {row.original?.promotionCode ?? '-'}
              </p>

              {/* {schemeStatus(data.startsAt, data.endsAt, false)} */}
            </View>
          </div>
        );
      },
    },
    {
      id: 'status',
      header: () => {
        return tableHeader('Status');
      },
      cell: (props: any) => {
        return schemeStatus(
          props.row.origin?.startsAt,
          props.row.origin?.endsAt,
          false
        );
      },
    },
    {
      id: 'SKU Code',
      header: () => {
        return tableHeader('SKU Code');
      },
      cell: ({ row }: any) => {
        return (
          <p
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              color: theme.text.primary,
              // marginLeft: 2,
            }}
          >
            {row.original?.promotionType === SchemeTypes.BUYXGETY
              ? row.original?.skusX
              : row.original?.promotionType === 'product_discount' ||
                row.original?.promotionType === SchemeTypes.PRODUCTDISCOUNT
              ? row.original?.sku
              : '-'}
          </p>
        );
      },
    },
    {
      id: 'Title',
      header: () => {
        return tableHeader('Scheme Title');
      },
      cell: ({ row }: any) => {
        return (
          <p
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              color: theme.text.primary,
            }}
          >
            <Tooltip
              title={row.original?.name}
              placement="bottom-start"
              arrow={true}
            >
              <div>{titleTruncate(row.original?.name, 14)}</div>
            </Tooltip>
          </p>
        );
      },
    },
    {
      id: 'Scheme Type',
      header: () => {
        return tableHeader('Scheme Type');
      },
      cell: ({ row }: any) => {
        return (
          <div
            style={{
              display: 'inline-block',
            }}
          >
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
              }}
            >
              {row.original?.promotionType === SchemeTypes.BUYXGETY
                ? 'FreeProduct'
                : 'Offer'}
            </span>
            {row.original?.promotionType === SchemeTypes.BUYXGETY
              ? getSvgComponent(sellerSVGS.FreeItemIcon)
              : row.original?.promotionType === 'product_discount' ||
                row.original?.promotionType === SchemeTypes.PRODUCTDISCOUNT
              ? getSvgComponent(sellerSVGS.DiscountIcon)
              : null}
          </div>
        );
      },
    },
    {
      id: 'PTS',
      header: () => {
        return tableHeader('PTS');
      },
      cell: ({ row }: any) => {
        return (
          <div>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'right',
              }}
            >
              {Boolean(row.original?.pts)
                ? `₹${(Number(row.original?.pts) / 100 ?? 0).toFixed(2)}`
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Min Qty',
      header: () => {
        return tableHeader('Min Qty');
      },
      cell: ({ row }: any) => {
        return (
          <div>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'right',
              }}
            >
              {row.original?.minimumQty ?? 0}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Free Qty',
      header: () => {
        return tableHeader('Free Qty');
      },
      cell: ({ row }: any) => {
        return (
          <div>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'right',
              }}
            >
              {row.original?.promotionType === SchemeTypes.BUYXGETY
                ? row.original?.qtyY
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Discount',
      header: () => {
        return tableHeader('Discount');
      },
      cell: ({ row }: any) => {
        return (
          <div>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'right',
              }}
            >
              {row.original?.promotionType === SchemeTypes.BUYXGETY
                ? '-'
                : row.original?.discountPercentage
                ? `${row.original?.discountPercentage}%`
                : '-'}
            </p>
          </div>
        );
      },
    },
   
  ];

  if(!isCfa) {
    columnData.push( {
      id: 'addToCart',
      header: () => tableHeader(''),
      cell: ({ row }: any) => {
        const selectedOrder: ProductQnty = {
          id: parseInt(
            row.original?.promotionType === SchemeTypes.BUYXGETY ||
              row.original?.promotionType === 'buy_x_get_y'
              ? JSON.parse(row.original?.variantIdsX)[0]
              : JSON.parse(row.original?.productVariantIds)[0]
          ),
          baseUom: row.original?.baseUom,
          minOrderQty:
            row.original?.promotionType === SchemeTypes.BUYXGETY ||
            row.original?.promotionType === 'buy_x_get_y'
              ? row.original?.qtyXFrom
              : row.original?.minimumQty ?? 1,
          maxOrderQty:
            row.original?.promotionType === SchemeTypes.BUYXGETY ||
            row.original?.promotionType === 'buy_x_get_y'
              ? row.original?.qtyXTo
              : row.original?.maximumQty ?? 100,
        };

        return <AddToCart selectedOrder={selectedOrder} isScheme={true} />;
      },
    },)
  }

  const requiredColumns = isFilterSelected
    ? editIcon
      ? columnData.filter((x) =>
          [
            'Scheme Code',
            'status',
            'SKU Code',
            'Title',
            'Scheme Type',
            'PTS',
            'Min Qty',
            'Free Qty',
            'Discount',
          ].includes(x.id)
        )
      : columnData.filter((x) =>
          [
            'Scheme Code',
            'status',
            'SKU Code',
            'Title',
            'Scheme Type',
            'PTS',
            'Min Qty',
            'Free Qty',
            'Discount',
            'addToCart',
          ].includes(x.id)
        )
    : editIcon
    ? columnData.filter((x) =>
        [
          'Scheme Code',
          'status',
          'SKU Code',
          'Title',
          'Scheme Type',
          'PTS',
          'Min Qty',
          'Free Qty',
          'Discount',
        ].includes(x.id)
      )
    : columnData.filter((x) =>
        [
          'Scheme Code',
          'status',
          'SKU Code',
          'Title',
          'Scheme Type',
          'PTS',
          'Min Qty',
          'Free Qty',
          'Discount',
          'addToCart',
        ].includes(x.id)
      );

  return (
    <AllInclusiveTable
      columns={requiredColumns}
      data={schemes?.filter((x) => x?.promotionType !== null) ?? []}
    />
  );
};

export default SchemesList;
