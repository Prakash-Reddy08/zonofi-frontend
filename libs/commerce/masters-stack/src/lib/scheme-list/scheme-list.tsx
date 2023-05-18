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
import Icon from 'react-native-easy-icon';
import { SVGS as sellerSVGS } from 'libs/seller/components/src/lib/Assets';
import { SVGS } from '@zonofi/commerce-design-system';

interface SchemeListProps {
  schemes: Scheme[];
  onOpenDrawer: (id: number) => void;
  setEditableView: (state: boolean) => void;
  setSelectedId: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  setCheckId: (id: number) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  data: any;
  setIsOpen: (state: boolean) => void;
  isFilterSelected: boolean;
}

interface ProductQnty {
  id: number;
  quantity: number;
  update: boolean;
  addLoading?: boolean;
}

export const SchemesList: React.FC<SchemeListProps> = ({
  schemes,
  onOpenDrawer,
  setEditableView,
  setSelectedId,
  selectedIds,
  setSelectedIds,
  setCheckId,
  setSortBy,
  sortDirection,
  setSortDirection,
  setIsOpen,
  data,
  isFilterSelected,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const orderLines = useAppSelector(getActiveOrderLines);
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [focusedInputId, setFocusedInputId] = useState<string>();
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const [editedId, setEditedId] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const updateQuantity = (productId: string, value: string) => {
    setProductQnty(
      productQnty?.map((x) => {
        return x.id === parseInt(productId)
          ? {
              ...x,
              quantity: parseInt(value.length === 0 ? '0' : value),
              update: x.quantity !== parseInt(value.length === 0 ? '0' : value),
            }
          : x;
      })
    );
  };

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  const schemeStatus = (startAt: Date, endAt: Date) => {
    if (moment(data?.startsAt).isAfter(moment())) {
      return (
        <View>
          <p
            style={{
              fontFamily: theme.fontConfig.firaSansRegular.fontFamily,
              fontSize: 10,
              color: '#4481B4',
            }}
            onMouseEnter={() => {
              <Popup
                position={['bottom left', 'top left']}
                closeOnDocumentClick
                contentStyle={{ zIndex: 1500 }}
                arrowStyle={{ color: theme.tag }}
              >
                <div
                  style={{
                    backgroundColor: theme.tag,
                    borderColor: '#C9CCD6',
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 90,
                    height: 30,
                    boxShadow: '0px 0px 10px #00000040',
                  }}
                >
                  <p
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      borderColor: '#C9CCD6',
                      borderWidth: 1,
                      textAlign: 'center',
                      padding: 5,
                    }}
                  >
                    Starting from {moment(startAt, 'Do MMMM YYYY')}
                  </p>
                </div>
              </Popup>;
            }}
            onMouseLeave={() => {}}
          >
            Coming Soon
          </p>
        </View>
      );
    } else if (moment(data?.endsAt).isBefore(moment())) {
      return (
        <View>
          <p
            style={{
              fontFamily: theme.fontConfig.firaSansRegular.fontFamily,
              fontSize: 10,
              color: '#C93532',
            }}
            onMouseEnter={() => {
              <Popup
                position={['bottom left', 'top left']}
                closeOnDocumentClick
                contentStyle={{ zIndex: 1500 }}
                arrowStyle={{ color: theme.tag }}
              >
                <div
                  style={{
                    backgroundColor: theme.tag,
                    borderColor: '#C9CCD6',
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 90,
                    height: 30,
                    boxShadow: '0px 0px 10px #00000040',
                  }}
                >
                  <p
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      borderColor: '#C9CCD6',
                      borderWidth: 1,
                      textAlign: 'center',
                      padding: 5,
                    }}
                  >
                    Expired on {moment(endAt, 'Do MMMM YYYY')}
                  </p>
                </div>
              </Popup>;
            }}
            onMouseLeave={() => {}}
          >
            Expired
          </p>
        </View>
      );
    } else {
      return (
        <View>
          <p
            style={{
              fontFamily: theme.fontConfig.firaSansRegular.fontFamily,
              fontSize: 10,
              color: '#4F9E52',
            }}
            onMouseEnter={() => {
              <Popup
                position={['bottom left', 'top left']}
                closeOnDocumentClick
                contentStyle={{ zIndex: 1500 }}
                arrowStyle={{ color: theme.tag }}
              >
                <div
                  style={{
                    backgroundColor: theme.tag,
                    borderColor: '#C9CCD6',
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 90,
                    height: 30,
                    boxShadow: '0px 0px 10px #00000040',
                  }}
                >
                  <p
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      borderColor: '#C9CCD6',
                      borderWidth: 1,
                      textAlign: 'center',
                      padding: 5,
                    }}
                  >
                    {moment(startAt, 'Do')}
                    {-moment(endAt, 'Do MMMM YYYY')}
                  </p>
                </div>
              </Popup>;
            }}
            onMouseLeave={() => {}}
          >
            Active
          </p>
        </View>
      );
    }
  };

  const changeQuantityToCart = (id: number) => {
    // setUpdateQuantityLoading(id);
    setEditedId(id);
    !response.isLoading &&
      post({
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          sellerWorkspaceId: selectedPrincipal?.sellerId,
          lines: [
            {
              productVariantId: id,
              quantity:
                productQnty?.find((x) => x.id === id)?.quantity === 0
                  ? 1
                  : productQnty?.find((x) => x.id === id)?.quantity ?? 1,
            },
          ],
        },
      });
  };

  // useEffect(() => {
  //   const productQuantity = data?.map((product: any) => {
  //     const newObject = {
  //       id: parseInt(product?.id),
  //       quantity:
  //         orderLines?.find((x: OrderLine) => x?.productVariantId === product.id)
  //           ?.quantity || 0,
  //       update: false,
  //     };
  //     return newObject;
  //   });
  //   setProductQnty(productQuantity);
  // }, [orderLines, data]);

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
          return '8vw';
        case 'SKU code':
          return '9vw';
        case 'Title':
          return '12vw';
        case 'Scheme Type':
          return '13vw';
        case 'PTS':
          return '4vw';
        case 'Min Qty':
          return '4vw';
        case 'Discount':
          return '4vw';
        case 'Free Qty':
          return '4vw';
        default:
          return '5vw';
      }
    };

    const paddingLeft = headerText === 'Promotion Code' ? 10 : 0;

    const textAlign = ['Min Qty', 'Discount', 'Free Qty'].includes(headerText)
      ? 'center'
      : 'left';

    const sortByList = ['Min Qty', 'PTS', 'Free Qty', 'Discount'];
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: '12px',
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
            textAlign: textAlign,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img
                src={SVGS.SortIcon}
                style={{ marginLeft: 10 }}
                onClick={() => {
                  if (headerText === 'PTS') {
                    setSortBy('price');
                  } else if (headerText === 'Discount') {
                    setSortBy('discount');
                  } else if (headerText === 'Free Qty') {
                    setSortBy('freeQty');
                  } else if (headerText === 'Min Qty') {
                    setSortBy('minimumQty');
                  } else {
                    setSortBy('');
                  }
                  if (sortDirection === 'ASC') {
                    setSortDirection('DESC');
                  } else {
                    setSortDirection('ASC');
                  }
                }}
              />
            </>
          ) : (
            <>{headerText}</>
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
          marginTop: '2px',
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
              width: '10vw',
              paddingLeft: 30,
            }}
          >
            {!editIcon && (
              <img
                src={
                  selectedIds?.includes(data?.id)
                    ? SVGS.CheckBoxGreen
                    : SVGS.CheckBox
                }
                style={{ paddingRight: 20, paddingLeft: 10 }}
                onClick={() => {
                  selectedIds?.includes(data?.id)
                    ? setSelectedIds(selectedIds.filter((x) => x !== data?.id))
                    : setCheckId(data?.id);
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
                fontSize: 14,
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
          <div
            onMouseEnter={handlePressIn}
            onMouseLeave={handlePressOut}
            style={{ width: '12vw' }}
          >
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.name?.includes(' ')
                ? data?.name
                : titleTruncate(data?.name, 20)}
            </p>
            {isHovered && (
              <Popup
                position={['bottom left', 'top left']}
                closeOnDocumentClick
                contentStyle={{ zIndex: 1500 }}
                arrowStyle={{ color: theme.tag }}
              >
                <div
                  style={{
                    backgroundColor: theme.tag,
                    borderColor: '#C9CCD6',
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 90,
                    height: 30,
                    boxShadow: '0px 0px 10px #00000040',
                  }}
                >
                  <p
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      borderColor: '#C9CCD6',
                      borderWidth: 1,
                      textAlign: 'center',
                      padding: 5,
                    }}
                  >
                    {data?.name}
                  </p>
                </div>
              </Popup>
            )}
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
              alignItems: 'center',
              width: '13vw',
            }}
          >
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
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
                fontSize: 14,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY ? data?.qtyX : '-'}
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
                fontSize: 14,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY
                ? '-'
                : data.minimumQty ?? 0}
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
                fontSize: 14,
                color: theme.text.primary,
                textAlign: 'center',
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
                fontSize: 14,
                color: theme.text.primary,
                textAlign: 'center',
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
      id: 'options',
      Header: () => tableHeader(''),
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '3vw',
            }}
          >
            <Popup
              trigger={
                <View>
                  <Icon
                    type={'feather'}
                    name={'more-vertical'}
                    color={colors.manatee.color}
                    size={25}
                  />
                </View>
              }
              on={['click']}
              position={['bottom left', 'top left']}
              closeOnDocumentClick
              contentStyle={{ zIndex: 1500 }}
              arrowStyle={{ color: theme.tag }}
            >
              <div
                style={{
                  backgroundColor: theme.tag,
                  borderColor: '#C9CCD6',
                  borderRadius: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 90,
                  height: 30,
                  boxShadow: '0px 0px 10px #00000040',
                }}
              >
                <p
                  style={{
                    fontSize: 16,
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    borderColor: '#C9CCD6',
                    borderWidth: 1,
                    textAlign: 'center',
                    padding: 5,
                  }}
                >
                  {data?.enable ? 'Deactivate' : 'Activate'}
                </p>
              </div>
            </Popup>
          </div>
        );
      },
    },
    {
      id: 'addToCart',
      Header: () => tableHeader('Action'),
      accessor: (data: any) => {
        const prductInACart =
          orderLines?.find((x: OrderLine) => x?.productVariantId === data.id)
            ?.quantity || 0;

        const selectedOrder = productQnty?.find(
          (x) => x.id === parseInt(data.id)
        );
        const qnty = selectedOrder?.quantity ?? 0;
        const updateQuantityLoading = response?.isLoading;
        const changeQuantity = selectedOrder?.update ?? false;

        const minOrderQty =
          _.isUndefined(data?.minOrderQty) || data?.minOrderQty === 0
            ? 1
            : data?.minOrderQty ?? 1;

        const maxOrderQty =
          _.isUndefined(data?.maxOrderQty) || data?.maxOrderQty === 0
            ? 1000
            : data?.maxOrderQty ?? 1000;

        const qtyMultiplier =
          _.isUndefined(data?.qtyMultiplier) || data?.qtyMultiplier === 0
            ? 1
            : data?.qtyMultiplier ?? 1;

        const baseUOM = data?.baseUom ?? 'PCS';

        const isAllowedQnty =
          minOrderQty <= qnty &&
          qnty <= maxOrderQty &&
          qnty % qtyMultiplier === 0;

        const isAllowedMultiplier =
          minOrderQty > qnty ||
          qnty > maxOrderQty ||
          qnty % qtyMultiplier !== 0;
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '10vw',
            }}
          >
            {prductInACart === 0 ? (
              <div>
                <TouchableOpacity
                  onPress={async () => {
                    await updateQuantity(data?.id, minOrderQty);
                    changeQuantityToCart(data?.id);
                  }}
                >
                  <div
                    style={{
                      ...fontConfig.default.medium,
                      fontSize: 16,
                      color: theme.table.underline,
                    }}
                  >
                    Add to Cart
                    <Icon
                      type={'font-awesome'}
                      name={'arrow-circle-right'}
                      color={theme.table.underline}
                      size={12}
                      style={{ marginLeft: 8, marginTop: 1 }}
                    />
                  </div>
                </TouchableOpacity>
              </div>
            ) : (
              <div
                style={{
                  flexDirection: 'column',
                  justifyContent: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  marginTop: 5,
                  marginBottom: 5,
                }}
              >
                <div
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  {isAllowedMultiplier && (
                    <div style={{ marginLeft: -20 }}>
                      <Popup
                        trigger={
                          <img
                            src={SVGS.infoOutlineIcon}
                            style={{
                              cursor: 'pointer',
                              zIndex: 9999,
                            }}
                          />
                        }
                        on={['click']}
                        position={['bottom center', 'top center']}
                        closeOnDocumentClick
                        contentStyle={{ zIndex: 1500 }}
                        arrowStyle={{ color: '#34353e' }}
                      >
                        <div
                          style={{
                            backgroundColor: '#34353e',
                            padding: '15px',
                            borderRadius: '4px',
                          }}
                        >
                          <p
                            style={{
                              margin: 0,
                              color: '#9295a5',
                              fontSize: '10px',
                              textTransform: 'uppercase',
                              letterSpacing: '1px',
                              fontFamily: theme.fontConfig.regular.fontFamily,
                            }}
                          >
                            INCORRECT Quantity
                          </p>
                          <p
                            style={{
                              margin: 0,
                              color: theme.text.primary,
                              fontSize: '14px',
                              paddingTop: '6px',
                              fontFamily: theme.fontConfig.regular.fontFamily,
                            }}
                          >
                            {prductInACart % qtyMultiplier !== 0
                              ? `Please enter a quantity in multipliers of
                        ${qtyMultiplier}`
                              : `Please enter a quantity between the range ${minOrderQty}
                        - ${maxOrderQty}`}
                          </p>
                        </div>
                      </Popup>
                    </div>
                  )}
                  {changeQuantity &&
                    isAllowedQnty &&
                    (!_.isUndefined(updateQuantityLoading)
                      ? updateQuantityLoading && (
                          <ActivityIndicator
                            color={theme.text.primary}
                            size={20}
                            style={{ marginLeft: -20 }}
                          />
                        )
                      : null)}
                  {!changeQuantity && (
                    <Icon
                      type="material"
                      name="check-circle"
                      color={colors.munsellGreen.color}
                      size={20}
                      style={{ marginLeft: -20 }}
                    />
                  )}
                  <input
                    className={
                      !changeQuantity ? 'editInputBox' : 'editInputBoxFailed'
                    }
                    onChange={(e) => {
                      updateQuantity(data?.id, e.target.value);
                    }}
                    value={qnty}
                    style={{
                      width: 47,
                      height: 30,
                      display: 'inline-block',
                      padding: 3,
                      borderWidth: 2,
                      borderRadius: 8,
                      color: theme.text.primary,
                      backgroundColor: theme.table.tag,
                      borderStyle: 'solid',
                      textAlign: 'center',
                      alignSelf: 'center',
                      marginLeft:
                        isAllowedMultiplier || isAllowedQnty ? 10 : 15,
                    }}
                    onBlur={() =>
                      isAllowedQnty && changeQuantityToCart(data?.id)
                    }
                    onFocus={() => {
                      setFocusedInputId(data?.id);
                    }}
                  />
                  <div
                    style={{
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      fontSize: 16,
                      color: '#9295A5',
                      marginLeft: 5,
                    }}
                  >
                    {baseUOM}
                  </div>
                </div>
                {focusedInputId === data?.id && (
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: colors.lightGrey.color,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      marginTop: 6,
                      marginLeft: -20,
                      fontStyle: 'italic',
                    }}
                  >
                    Limit • {minOrderQty} - {maxOrderQty}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      },
    },
  ];

  const requiredColumns = editIcon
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
          'options',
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

  const filteredColumns = isFilterSelected
    ? requiredColumns.filter((x) =>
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
