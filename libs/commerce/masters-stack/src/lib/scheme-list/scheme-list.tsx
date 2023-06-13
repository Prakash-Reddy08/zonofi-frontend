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
        <View style={{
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
          paddingVertical:2,
          width:'5vw',
        }}>
          {!containerStyle && (
            <View style={{ marginRight: 2, }}>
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
              margin:0,
              padding:0,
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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';

  const isSelected = (id: any) => {
    return selectedIds?.includes(id);
  };

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Scheme Code':
          return '12vw';
        case 'Status':
          return '9vw';
        case 'SKU code':
          return '9vw';
        case 'Title':
          return '12vw';
        case 'Scheme Type':
          return '10vw';
        case 'PTS':
          return '4vw';
        case 'Min Qty':
          return '5vw';
        case 'Discount':
          return '4vw';
        case 'Free Qty':
          return '6vw';
        default:
          return '6vw';
      }
    };

    const paddingLeft = headerText === 'Scheme Code' ? 20 : 0;

    const marginLeft = () => {
      switch (headerText) {
        case 'Title':
          return '-0.5vw';
        case 'PTS':
          return '0.6vw';
        case 'Min Qty':
          return '0.33vw';

        default:
          return '0vw';
      }
    };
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
          width: renderWidth(),
          paddingLeft: paddingLeft,
          marginLeft: marginLeft(),
          // minWidth: 100,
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
                  {!editIcon ? (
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
      Header: () => {
        return tableHeader('Scheme Code');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '12vw',
              paddingLeft: 15,
            }}
          >
            {!editIcon && (
              <img
                src={isSelected(data?.id) ? SVGS.Checked : SVGS.DefaultCheck}
                style={{ paddingLeft: 2, marginRight: 5, marginTop: 6 }}
                onClick={() => {
                  if (!selectedIds?.includes(data.id)) {
                    setSelectedIds([...selectedIds, data.id]);
                  } else {
                    setSelectedIds(
                      selectedIds.filter((number) => number !== data.id)
                    );
                  }
                }}
              />
            )}
            <View style={{ flexDirection: 'column' }}>
              <p
                style={{
                  fontSize: 14,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.table.underline,
                  textDecoration: 'underline',
                  marginBottom: 1,
                  paddingLeft: 15,
                }}
                onClick={() => {
                  onOpenDrawer(data.id);
                }}
              >
                {data?.promotionCode ?? '-'}
              </p>

              {/* {schemeStatus(data.startsAt, data.endsAt, false)} */}
            </View>
          </div>
        );
      },
    },
    {
      id: 'status',
      Header: () => {
        return tableHeader('Status');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <View style={{ flexDirection: 'column' }}>
              {schemeStatus(data.startsAt, data.endsAt, false)}
            </View>
          </div>
        );
      }
    },
    {
      id: 'SKU Code',
      Header: () => {
        return tableHeader('SKU Code');
      },
      accessor: (data: Scheme) => {
        return (
          <div style={{ width: '9vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                marginLeft: 2,
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY
                ? data?.skusX
                : data.promotionType === 'product_discount' ||
                  data.promotionType === SchemeTypes.PRODUCTDISCOUNT
                  ? data?.sku
                  : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Title',
      Header: () => {
        return tableHeader('Product Title');
      },
      accessor: (data: Scheme) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                marginLeft: 11
              }}
            >
              <Tooltip title={data?.title} placement="bottom-start" arrow={true} >
                <div>{titleTruncate(data?.title, 14)}</div>
              </Tooltip>
            </p>
          </div>
        );
      },
    },
    {
      id: 'Scheme Type',
      Header: () => {
        return tableHeader('Scheme Type');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '10vw',
              marginLeft: -10,
            }}
          >
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY
                ? 'FreeProduct'
                : 'Offer'}
            </p>
            {data.promotionType === SchemeTypes.BUYXGETY
              ? getSvgComponent(sellerSVGS.FreeItemIcon)
              : data.promotionType === 'product_discount' ||
                data.promotionType === SchemeTypes.PRODUCTDISCOUNT
                ? getSvgComponent(sellerSVGS.DiscountIcon)
                : null}
          </div>
        );
      },
    },
    {
      id: 'PTS',
      Header: () => {
        return tableHeader('PTS');
      },
      accessor: (data: Scheme) => {
        return (
          <div style={{ width: '4vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'right',
              }}
            >
              {Boolean(data.pts) ? `₹${(Number(data?.pts) / 100 ?? 0).toFixed(2)}` : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Min Qty',
      Header: () => {
        return tableHeader('Min Qty');
      },
      accessor: (data: Scheme) => {
        return (
          <div style={{ width: '4vw', marginLeft: 20 }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'right',
              }}
            >
              {data?.minimumQty ?? 0}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Free Qty',
      Header: () => {
        return tableHeader('Free Qty');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              width: '4vw',
              marginLeft: 32.5
            }}
          >
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'right',
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY ? data?.qtyY : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Discount',
      Header: () => {
        return tableHeader('Discount');
      },
      accessor: (data: Scheme) => {
        return (
          <div style={{ width: '4vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'right',
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY
                ? '-'
                : data?.discountPercentage
                  ? `${data?.discountPercentage}%`
                  : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'addToCart',
      Header: () => tableHeader(''),
      accessor: (data: any) => {
        const selectedOrder: ProductQnty = {
          id: parseInt(
            data.promotionType === SchemeTypes.BUYXGETY ||
              data.promotionType === 'buy_x_get_y'
              ? JSON.parse(data.variantIdsX)[0]
              : JSON.parse(data.productVariantIds)[0]
          ),
          baseUom: data?.baseUom,
          minOrderQty:
            data.promotionType === SchemeTypes.BUYXGETY ||
              data.promotionType === 'buy_x_get_y'
              ? data?.qtyXFrom
              : data?.minimumQty ?? 1,
          maxOrderQty:
            data.promotionType === SchemeTypes.BUYXGETY ||
              data.promotionType === 'buy_x_get_y'
              ? data?.qtyXTo
              : data?.maximumQty ?? 100,
        };

        return (
          <div
            style={{
              display: 'flex',
              width: '6vw',
            }}
          >
            {' '}
            <AddToCart selectedOrder={selectedOrder} isScheme={true} />
          </div>
        );
      },
    },
  ];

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
    <View style={{ flex: 1, height: '85vh' }}>
      <ReactTable
        columns={requiredColumns}
        data={schemes?.filter((x) => x?.promotionType !== null) ?? []}
        isCustomer={false}
        rowBorder={true}
        navigation={() => { }}
        padding={4}
      />
    </View>
  );
};

export default SchemesList;
