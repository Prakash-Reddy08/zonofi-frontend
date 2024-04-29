/* eslint-disable-next-line */
import { SVGS } from '@zonofi/commerce-design-system';
import {
  Facets,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  getActiveOrder,
  useUpdateActiveOrderItemMutation,
  OrderLine,
  showToast,
  dispatch,
  ErrorVariants,
  getActiveOrderLines,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  ReactTable,
  titleTruncate,
  heightPercentageToDPBoundsViewPort as hvp,
  fontConfig,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState, useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import EasyIcon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { ActivityIndicator } from 'react-native-paper';
import Popup from 'reactjs-popup';
export interface ProductsDisplayListProps {
  facets: Facets[];
  data: any;
  setIsOpen: (state: boolean) => void;
  setEditableView: (state: boolean) => void;
  setSelectedId: (id: number) => void;
}

interface ProductQnty {
  id: number;
  quantity: number;
  update: boolean;
  addLoading?: boolean;
}

export const ProductsDisplayList: React.FC<ProductsDisplayListProps> = ({
  facets,
  data,
  setIsOpen,
  setEditableView,
  setSelectedId,
}) => {
  const editIcon = useAppSelector(getPrincipalWorkspaceDetails)?.type === 'S';
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const orderLines = useAppSelector(getActiveOrderLines);
  const [post, response] = useUpdateActiveOrderItemMutation();
  const [focusedInputId, setFocusedInputId] = useState<string>();
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const [editedId, setEditedId] = useState(0);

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

  useEffect(() => {
    const productQuantity = data?.map((product: any) => {
      const newObject = {
        id: parseInt(product?.id),
        quantity:
          orderLines?.find((x: OrderLine) => x?.productVariantId === product.id)
            ?.quantity || 0,
        update: false,
      };
      return newObject;
    });
    setProductQnty(productQuantity);
  }, [orderLines, data]);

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

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columns = [
    {
      id: 'sku-code',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'center',
              color: '#9295A5',
              fontSize: 12,
              width: '40%',
              height: 14,
              marginLeft: 15,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'end',
            }}
          >
            SKU Code
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '50%',
              display: 'flex',
              flexDirection: 'row',
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              height: 44,
              justifyContent: 'flex-end',
              textAlign: 'end',
              color: data.color,
            }}
          >
            {data?.sku}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'upc',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 0.1,
              borderBottomColor: '#292933',
              justifyContent: 'flex-start',
              color: '#9295A5',
              fontSize: 12,
              width: '10%',
              height: 14,
              marginLeft: 30,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'start',
            }}
          >
            UPC
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '10%',
              display: 'flex',
              flexDirection: 'row',
              fontSize: 14,
              justifyContent: 'flex-end',
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'end',
              color: data.color,
              marginLeft: 30,
            }}
          >
            {data?.ean ?? '-'}
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'product-title',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              textAlign: 'start',
              width: 70,
              color: '#9295A5',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 12,
            }}
          >
            Product Title
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'flex-start',
              flexDirection: 'row',
              fontSize: 14,
              // width: '100%',
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'left',
              color: data.color,
            }}
          >
            {titleTruncate(data?.name ?? '-', 30)}
          </div>
        );
      },
      alignment: 'flex-start',
    },
    // {
    //   id: 'base-uom',
    //   Header: () => {
    //     return (
    //       <div
    //         style={{
    //           borderBottomWidth: 0.1,
    //           borderBottomColor: '#292933',
    //           justifyContent: 'flex-start',
    //           color: '#9295A5',
    //           fontSize: 12,
    //           width: '30%',
    //           height: 14,
    //           // marginLeft: 10,
    //           fontFamily: theme.fontConfig.regular.fontFamily,
    //           textAlign: 'start',
    //         }}
    //       >
    //         Base UOM
    //       </div>
    //     );
    //   },
    //   accessor: (data: any) => {
    //     return (
    //       <div
    //         style={{
    //           alignItems: 'center',
    //           width: '30%',
    //           display: 'flex',
    //           flexDirection: 'row',
    //           fontSize: 14,
    //           justifyContent: 'flex-end',
    //           fontFamily: theme.fontConfig.regular.fontFamily,
    //           color: data.color,
    //           textAlign: 'end',
    //         }}
    //       >
    //         {data?.baseUom ?? '-'}
    //       </div>
    //     );
    //   },
    //   alignment: 'flex-end',
    // },
    {
      id: 'mrp',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              width: '22%',
              color: '#9295A5',
              textAlign: 'end',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 12,
            }}
          >
            PTS
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <span
            style={{
              alignItems: 'center',
              width: '22%',
              display: 'flex',
              justifyContent: 'flex-end',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'end',
              color: data.color,
            }}
          >
            <sup>₹</sup>
            {(data?.price / 100 ?? 0).toFixed(2)}
          </span>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'hsn-code',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              textAlign: 'start',
              width: '32%',
              color: '#9295A5',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 12,
            }}
          >
            Tax Category
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              justifyContent: 'flex-start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'start',
              // marginLeft: '12%',
              color: data.color,
            }}
          >
            {data?.taxCategory?.name}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'division',
      Header: () => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              textAlign: 'center',
              width: '100%',
              color: '#9295A5',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 12,
            }}
          >
            Division
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '70%',
              display: 'flex',
              justifyContent: 'center',
              flexDirection: 'row',
              fontSize: 8,
              fontFamily: theme.fontConfig.regular.fontFamily,
              textAlign: 'center',
              // marginLeft: '12%',
              color: data.color,
              // flexWrap: 'wrap',
            }}
          >
            {data?.division?.map((division: any, index: any) => {
              const colors = [
                { color: '#DBD1F5', bgColor: '#24118A' },
                { color: '#EFFBDA', bgColor: '#7AA049' },
                { color: '#F6DDD4', bgColor: '#893227' },
                { color: '#DEF0FC', bgColor: '#3F6899' },
                { color: '#FDF6D6', bgColor: '#957F39' },
                { color: '#DFFBEF', bgColor: '#5E9A75' },
                { color: '#E3FEFE', bgColor: '#65A49E' },
              ];
              // const background = ['#24118A', '#7AA049', '#893227'];
              return (
                <>
                  {index <= 1 ? (
                    <div
                      key={index}
                      style={{
                        height: 20,
                        borderRadius: 4,
                        // border: `1px solid ${colors[index]}`,
                        padding: 4,
                        backgroundColor: `${colors[index].color}`,
                        paddingTop: 4,
                        marginRight: 6,
                        marginTop: 4,
                        paddingBottom: 4,
                        textAlign: 'center',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          color: `${colors[index].bgColor}`,
                          fontSize: 10,
                          fontFamily: theme.fontConfig.regular.fontFamily,
                          textAlign: 'center',
                          alignSelf: 'center',
                        }}
                      >
                        {titleTruncate(division?.name ?? '-', 18)}
                      </span>
                    </div>
                  ) : (
                    <span
                      style={{
                        color: theme.text.primary,
                        fontSize: 14,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        textAlign: 'center',
                      }}
                    >
                      {`+${data.division.length - 2}`}{' '}
                    </span>
                  )}
                </>
              );
            })}
          </div>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'drug',
      Header: (dynamicColumn: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'start',
              // marginLeft: 2,
              width: '40%',
              color: '#9295A5',
              justifyContent: 'flex-end',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 12,
            }}
          >
            {!_.isNull(facets) && !_.isNull(facets[0]) ? facets[0]?.name : '-'}
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: theme.fontConfig.regular.fontFamily,
              // marginLeft: '17%',
              justifyContent: 'flex-end',
              color: data.color,
            }}
          >
            {data?.facet1}
          </div>
        );
      },
    },
    {
      id: 'molecule',
      Header: (dynamicColumn: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              textAlign: 'end',
              // width: 100,
              width: '55%',
              color: '#9295A5',
              justifyContent: 'flex-end',
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            {!_.isNull(facets) && !_.isNull(facets[1]) ? facets[1]?.name : '-'}
          </div>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '55%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: theme.fontConfig.regular.fontFamily,
              // marginLeft: '17%',
              justifyContent: 'flex-end',
              color: data.color,
            }}
          >
            {data?.facet2}
          </div>
        );
      },
    },
    {
      id: 'edit',
      Header: () => {
        return (
          // eslint-disable-next-line react/jsx-no-useless-fragment
          <>
            {editIcon && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  // marginLeft: -60,
                  textAlign: 'start',
                  width: 60,
                  // width: '55%',
                  color: '#9295A5',
                  justifyContent: 'flex-start',
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
              ></div>
            )}
          </>
        );
      },
      accessor: (data: any) => {
        return (
          <div
            style={{
              alignItems: 'center',
              // width: '5%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: theme.fontConfig.regular.fontFamily,
              // marginLeft: '17%',
              justifyContent: 'center',
              color: data.color,
            }}
          >
            {editIcon && (
              <div
                style={{
                  marginLeft: '10%',
                  textAlign: 'start',
                }}
              >
                <Icon
                  type={'feather'}
                  name={'edit-2'}
                  size={20}
                  color={theme.text.primary}
                  onPress={() => {
                    setIsOpen(true);
                    setEditableView(true);
                    setSelectedId(data?.id);
                    // setEmptyView(false);
                    // setSelectedId(data?.id);
                  }}
                />
              </div>
            )}
          </div>
        );
      },
    },
    {
      id: 'addToCart',
      Header: () => {
        return (
          <div
            style={{
              alignItems: 'center',
              width: '40%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              marginLeft: '35%',
              justifyContent: 'flex-start',
              color: '#9295A5',
            }}
          >
            Action
          </div>
        );
      },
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
              alignItems: 'center',
              // width: '5%',
              display: 'flex',
              textAlign: 'start',
              flexDirection: 'row',
              fontSize: 14,
              fontFamily: theme.fontConfig.regular.fontFamily,
              // marginLeft: '17%',
              justifyContent: 'center',
              color: data.color,
            }}
          >
            {prductInACart === 0 ? (
              <div style={{ width: '100%' }}>
                <TouchableOpacity
                  onPress={async () => {
                    await updateQuantity(data?.id, minOrderQty);
                    changeQuantityToCart(data?.id);
                  }}
                >
                  <div
                    style={{
                      backgroundColor: theme.table.tag,
                      borderRadius: 6,
                      paddingLeft: '20%',
                      paddingRight: '20%',
                      paddingTop: 10,
                      paddingBottom: 10,
                      marginTop: 10,
                      marginBottom: 10,
                      alignItems: 'flex-start',
                    }}
                  >
                    <div
                      style={{
                        ...fontConfig.default.medium,
                        fontSize: 12,
                        color: theme.text.primary,
                        textAlign: 'center',
                      }}
                    >
                      <EasyIcon
                        type="material-community"
                        name="cart"
                        size={12}
                        color={theme.text.primary}
                        style={{ paddingRight: 5 }}
                      />
                      ADD TO CART
                    </div>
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
                  paddingLeft: '15%',
                  paddingRight: '20%',
                  // paddingTop: 10,
                  // paddingBottom: 10,
                  marginTop: 5,
                  marginBottom: 5,
                  width: '5vw',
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
                      // backgroundColor: colors.eerieBlack.primary,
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
                      fontSize: 14,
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
    ? theme.enableEdit
      ? columns.filter((x) =>
          [
            'sku-code',
            'product-title',
            'upc',
            'base-uom',
            'mrp',
            'hsn-code',
            'drug',
            'molecule',
            'edit',
            'division',
          ].includes(x.id)
        )
      : columns.filter((x) =>
          [
            'sku-code',
            'product-title',
            'upc',
            'base-uom',
            'mrp',
            'hsn-code',
            'drug',
            'molecule',
            'division',
          ].includes(x.id)
        )
    : columns.filter((x) =>
        [
          'sku-code',
          'product-title',
          'upc',
          'base-uom',
          'mrp',
          'hsn-code',
          'drug',
          'molecule',
          'addToCart',
          'division',
        ].includes(x.id)
      );

  return (
    <View
      style={{
        height: '100%',
        marginTop: '1%',
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
      }}
    >
      <ReactTable
        columns={requiredColumns}
        padding={5}
        data={data ?? []}
        isCustomer={false}
        navigation={(id: number) => {
          setIsOpen(true);
          setSelectedId(id);
        }}
        excludeColumnIds={['addToCart']}
      />
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  counterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.onyx.color,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: hvp(3),
  },
  count: {
    backgroundColor: colors.darkGunmetal.color,
    padding: 12,
  },
  incrementButtons: { paddingHorizontal: 10, paddingVertical: 5 },
});

export default ProductsDisplayList;
