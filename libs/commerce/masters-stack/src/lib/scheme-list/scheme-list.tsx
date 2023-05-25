import React, { useContext, useEffect, useState } from 'react';
import moment from 'moment';
import _ from 'lodash';
import {
  ActivityIndicator,
  Pressable,
  TouchableOpacity,
  View,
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
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const orderLines = useAppSelector(getActiveOrderLines);
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [focusedInputId, setFocusedInputId] = useState<string>();

  const isSelected = (id: any) => {
    return selectedIds?.includes(id);
  };

  const schemeStatus = (startAt: Date, endAt: Date) => {
    return (
      <View>
        <Tooltip
          title={
            moment(startAt).isAfter(moment())
              ? `Starts on ${moment(startAt).format('Do MMMM YYYY')}`
              : moment(endAt).isBefore(moment())
              ? `Expired on ${moment(endAt).format('Do MMMM YYYY')}`
              : `${moment(startAt).format('Do')} - ${moment(endAt).format(
                  'Do MMMM YYYY'
                )}`
          }
          placement="bottom"
          arrow={true}
        >
          <p
            style={{
              fontFamily: theme.fontConfig.firaSansRegular.fontFamily,
              fontSize: 10,
              color: moment(startAt).isAfter(moment())
                ? '#4481B4'
                : moment(endAt).isBefore(moment())
                ? '#E85B49'
                : '#00C17F',
            }}
          >
            {moment(startAt).isAfter(moment())
              ? 'Coming soon'
              : moment(endAt).isBefore(moment())
              ? 'Expired'
              : 'Active'}
          </p>
        </Tooltip>
      </View>
    );
  };

  useEffect(() => {
    //TODO: Error handing and dispatch better do it in API
    if (response?.isSuccess && !_.isEmpty(response?.data?.errors)) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${response?.data?.errors[0]?.msg}${response?.data?.errors[0]?.productVariantId}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    } else if (response?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(response?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [response]);

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Scheme Code':
          return '12vw';
        case 'SKU code':
          return '9vw';
        case 'Title':
          return '12vw';
        case 'Scheme Type':
          return '10vw';
        case 'PTS':
          return '4vw';
        case 'Min Qty':
          return '4vw';
        case 'Discount':
          return '4vw';
        case 'Free Qty':
          return '4vw';
        default:
          return '6vw';
      }
    };

    const paddingLeft = headerText === 'Scheme Code' ? 25 : 0;

    const marginLeft = () => {
      switch (headerText) {
        case 'Min Qty':
          return '-4vw';
        case 'Discount':
          return '-9vw';
        case 'Free Qty':
          return '-6vw';
        default:
          return '0vw';
      }
    };
    const sortByList = ['Min Qty', 'Discount', 'Free Qty', 'PTS'];
    const selectAll = headerText === 'Scheme Code';

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
          paddingLeft: paddingLeft,
          marginLeft: marginLeft(),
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
                      setSortBy('price');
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
                src={isSelected(data?.id) ? SVGS.CheckBoxGreen : SVGS.CheckBox}
                style={{ paddingRight: 15, paddingLeft: 5 }}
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
            <View style={{ display: 'flex' }}>
              <p
                style={{
                  fontSize: 16,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  color: theme.table.underline,
                  textDecoration: 'underline',
                }}
                onClick={() => {
                  onOpenDrawer(data.id);
                }}
              >
                {data?.promotionCode ?? '-'}
              </p>
              {!isFilterSelected && schemeStatus(data.startsAt, data.endsAt)}
            </View>
          </div>
        );
      },
    },
    {
      id: 'status',
      Header: () => tableHeader('Status'),
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '10vw',
            }}
          >
            <p
              style={{
                fontSize: 10,
                color: moment(data?.startsAt).isAfter(moment())
                  ? '#4481B4'
                  : moment(data?.endsAt).isBefore(moment())
                  ? '#E85B49'
                  : '#00C17F',
                backgroundColor: moment(data?.startsAt).isAfter(moment())
                  ? '#D0DFEC'
                  : moment(data?.endsAt).isBefore(moment())
                  ? '#E85B491A'
                  : '#64E6BA1A',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                padding: 4,
              }}
            >
              {moment(data?.startsAt).isAfter(moment())
                ? 'COMING SOON'
                : moment(data?.endsAt).isBefore(moment())
                ? 'INACTIVE'
                : 'ACTIVE'}
            </p>
          </div>
        );
      },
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
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY
                ? data?.skusX.join(', ')
                : data.promotionType === SchemeTypes.PRODUCTDISCOUNT
                ? data?.sku.join(', ')
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Title',
      Header: () => {
        return tableHeader('Title');
      },
      accessor: (data: Scheme) => {
        return (
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
              }}
            >
              {data.name.length > 20 ? (
                <Tooltip title={data.name} placement="bottom" arrow={true}>
                  <div>{titleTruncate(data?.name, 20)}</div>
                </Tooltip>
              ) : (
                data.name
              )}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Scheme Type',
      Header: () => {
        return tableHeader('Scheme type');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'left',
              width: '10vw',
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
              : data.promotionType === SchemeTypes.PRODUCTDISCOUNT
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
                textAlign: 'left',
              }}
            >
              {data?.pts}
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
          <div style={{ width: '4vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'left',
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
          <div style={{ width: '4vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                textAlign: 'left',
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
                textAlign: 'left',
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
              width: '6 vw',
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
    <View style={{ flex: 1, maxHeight: '72vh' }}>
      <ReactTable
        columns={requiredColumns}
        data={schemes?.filter((x) => x?.promotionType !== null) ?? []}
        isCustomer={false}
        rowBorder={true}
        navigation={() => {}}
        padding={4}
      />
    </View>
  );
};

export default SchemesList;
