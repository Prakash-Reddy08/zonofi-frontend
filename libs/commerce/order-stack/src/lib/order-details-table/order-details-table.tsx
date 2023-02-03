import {
  getActiveOrder,
  getPrincipalWorkspaceDetails,
  OrderLine,
  useAddItemsToOrderMutation,
  useGetProductsDetailsMutation,
  useAppSelector,
  useLazyGetOrderDetailQuery,
  getModifiedProductIds,
  updateModifiedProductIds,
  dispatch,
} from '@zonofi/seller-rtk-store';
import { colors, fontConfig, ReactTable } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
import { SVGS } from '@zonofi/commerce-design-system';
import Popup from 'reactjs-popup';

interface OrderDetailsTableProps {
  orderStatus: string;
  orderLineData: OrderLine[];
  workspaceId: string;
  orderId: number;
}

interface ProductQnty {
  id: number;
  quantity: number;
  update: boolean;
  addLoading?: boolean;
}

export const OrderDetailsTable: React.FC<OrderDetailsTableProps> = ({
  orderStatus,
  orderLineData,
  workspaceId,
  orderId,
}) => {
  const [getProductDetails, ProductDetailsResponse] =
    useGetProductsDetailsMutation();
  const [addToOrder, addToOrderResponse] = useAddItemsToOrderMutation();
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const getOrderDetails = useAppSelector(getActiveOrder);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [fetch] = useLazyGetOrderDetailQuery();
  const [focusedInputId, setFocusedInputId] = useState<string>();
  const modifiedProductIds = useAppSelector(getModifiedProductIds);
  const [editedId, setEditedId] = useState('');
  const [isModified, setIsModified] = useState(false);

  useEffect(() => {
    setProductQnty(
      orderLineData?.map((product) => {
        return {
          id: parseInt(product?.productVariantId),
          quantity: product?.quantity,
          update: false,
        };
      })
    );
    const productVariantIds = orderLineData?.map((product) =>
      parseInt(product?.productVariantId)
    );
    getProductDetails({
      body: { productVariantIds },
      workspaceId: principalWorkspaceDetails?.sellerId,
    });
  }, [orderLineData]);

  const updateQuantity = (productId: string, value: string) => {
    setProductQnty(
      productQnty.map((x) => {
        return x.id === parseInt(productId)
          ? {
              ...x,
              quantity: parseInt(value.length === 0 ? '0' : value),
              update: x.quantity !== parseInt(value.length === 0 ? '0' : value),
            }
          : x;
      })
    );
    setIsModified(true);
  };

  const setUpdateQuantityLoading = (id?: string) => {
    if (id) {
      setProductQnty(
        productQnty.map((x) => {
          return x.id === parseInt(id)
            ? {
                ...x,
                addLoading: true,
              }
            : x;
        })
      );
    } else {
      setProductQnty(
        productQnty.map((x) => {
          return x.addLoading ? { ...x, addLoading: false } : x;
        })
      );
    }
  };

  const addOrder = (pId: string) => {
    setUpdateQuantityLoading(pId);
    setEditedId(pId);
    setIsModified(false);
    if (principalWorkspaceDetails.sellerId && getOrderDetails?.id) {
      addToOrder({
        body: {
          orderId: getOrderDetails.id.toString(),
          lines: [
            {
              productVariantId: pId,
              quantity:
                productQnty.find((x) => x.id === parseInt(pId))?.quantity ?? 0,
            },
          ],
        },
        workspaceId: principalWorkspaceDetails?.sellerId,
      });
    }
  };

  useEffect(() => {
    if (addToOrderResponse.isSuccess && addToOrderResponse.data) {
      const isProductIdExist = !modifiedProductIds.includes(editedId);
      isProductIdExist &&
        dispatch(updateModifiedProductIds([...modifiedProductIds, editedId]));
      if (workspaceId && orderId) {
        fetch({
          workspaceId: workspaceId,
          orderId: orderId,
        });
      }
      setUpdateQuantityLoading();
    }
  }, [addToOrderResponse, workspaceId, orderId]);

  const columns = [
    {
      id: 'sku',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 2,
              borderBottomColor: colors.charlestonGreen.secondary,

              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
              ...fontConfig.default.regular,

              fontSize: 12,
              color: colors.manatee.color,
              paddingLeft: 17,
            }}
          >
            SKU
          </div>
        );
      },
      accessor: (data: OrderLine) => {
        return (
          <div
            style={{
              ...fontConfig.default.regular,
              fontSize: 14,
              color: colors.white.color,
              paddingLeft: 17,
              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {data?.sku ?? '-'}
          </div>
        );
      },
    },
    {
      id: 'title',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 2,
              borderBottomColor: colors.charlestonGreen.secondary,
              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
              ...fontConfig.default.regular,

              fontSize: 12,
              color: colors.manatee.color,
            }}
          >
            Title
          </div>
        );
      },
      accessor: (data: OrderLine) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'left',
              width: '82%',
              marginLeft: '2.8%',
            }}
          >
            <div
              style={{
                ...fontConfig.default.regular,
                fontSize: 14,
                color: colors.white.color,
                justifyContent: 'left',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {data?.skuName ?? '-'}
            </div>
            {/* {true ? (
              <img src={SVGS.offerIcon} style={{ marginLeft: 10 }} />
            ) : (
              <img src={SVGS.primaryIcon} style={{ marginLeft: 10 }} />
            )} */}
          </div>
        );
      },
    },
    {
      id: 'price',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 2,
              borderBottomColor: colors?.charlestonGreen?.secondary,
              display: 'flex',
              alignItems: 'center',
              ...fontConfig.default.regular,
              fontSize: 12,
              color: colors.manatee.color,
              width: '87%',
            }}
          >
            Price
          </div>
        );
      },
      accessor: (data: OrderLine) => {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginLeft: '5.4%',
            }}
          >
            {data?.discountedLinePriceWithTax ? (
              <div
                style={{
                  flexDirection: 'row',
                  display: 'flex',
                }}
              >
                <div
                  style={{
                    ...fontConfig.default.regular,
                    fontSize: 14,
                    color: colors.manatee.color,
                    textDecoration: 'line-through',
                    marginRight: 20,
                  }}
                >
                  ₹{data?.unitPrice}
                </div>
                <div
                  style={{
                    ...fontConfig.default.regular,
                    fontSize: 14,
                    color: colors.white.color,
                  }}
                >
                  ₹{data?.discountedLinePriceWithTax}
                </div>
              </div>
            ) : (
              <div
                style={{
                  ...fontConfig.default.regular,
                  fontSize: 14,
                  color: colors.white.color,
                }}
              >
                ₹{data?.unitPrice}
              </div>
            )}
          </div>
        );
      },
    },
    {
      id: 'quantity',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 2,
              borderBottomColor: colors.charlestonGreen.secondary,
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'center',
              ...fontConfig.default.regular,

              fontSize: 12,
              color: colors.manatee.color,
            }}
          >
            Quantity
          </div>
        );
      },
      accessor: (data: OrderLine) => {
        const selectedOrder = productQnty?.find(
          (x) => x.id === parseInt(data?.productVariantId)
        );
        const qnty = selectedOrder?.quantity ?? 0;
        const changeQuantity = selectedOrder?.update ?? false;
        const updateQuantityLoading = selectedOrder?.addLoading;
        const productVariantAttribute = ProductDetailsResponse?.data?.find(
          (x) => x.id === parseInt(data?.productVariantId)
        )?.productVariantAttribute;

        const minOrderQty =
          _.isUndefined(productVariantAttribute?.minOrderQty) ||
          productVariantAttribute?.minOrderQty === 0
            ? 1
            : productVariantAttribute?.minOrderQty ?? 1;

        const maxOrderQty =
          _.isUndefined(productVariantAttribute?.maxOrderQty) ||
          productVariantAttribute?.maxOrderQty === 0
            ? 1000
            : productVariantAttribute?.maxOrderQty ?? 1000;

        const qtyMultiplier =
          _.isUndefined(productVariantAttribute?.qtyMultiplier) ||
          productVariantAttribute?.qtyMultiplier === 0
            ? 1
            : productVariantAttribute?.qtyMultiplier ?? 1;

        const baseUOM = productVariantAttribute?.baseUom ?? 'PCS';

        const isAllowedQnty =
          minOrderQty <= qnty &&
          qnty <= maxOrderQty &&
          qnty % qtyMultiplier === 0;

        const isAllowedMultiplier =
          minOrderQty > qnty ||
          qnty > maxOrderQty ||
          qnty % qtyMultiplier !== 0;

        return orderStatus === 'PaymentAuthorized' ? (
          <div
            style={{
              flexDirection: 'column',
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'flex-start',
              paddingLeft: '45%',
            }}
          >
            <div
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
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
                          fontFamily: 'Fira Sans',
                        }}
                      >
                        INCORRECT Quantity
                      </p>
                      <p
                        style={{
                          margin: 0,
                          color: '#fff',
                          fontSize: '14px',
                          paddingTop: '6px',
                          fontFamily: 'Fira Sans',
                        }}
                      >
                        {qnty % qtyMultiplier !== 0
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
                        color={colors.white.color}
                        size={20}
                        style={{ marginLeft: -20 }}
                      />
                    )
                  : null)}
              {modifiedProductIds.includes(data?.productVariantId) &&
                isAllowedQnty && (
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
                  (changeQuantity && isAllowedQnty) ||
                  (modifiedProductIds.includes(data?.productVariantId) &&
                    isAllowedQnty)
                    ? 'editInputBoxSuccess'
                    : isAllowedMultiplier
                    ? 'editInputBoxFailed'
                    : 'editInputBox'
                }
                onChange={(e) => {
                  updateQuantity(data?.productVariantId, e.target.value);
                }}
                value={qnty}
                style={{
                  width: 47,
                  height: 30,
                  display: 'inline-block',
                  padding: 3,
                  borderWidth: 2,
                  borderRadius: 8,
                  color: '#FFFFFF',
                  backgroundColor: colors.eerieBlack.primary,
                  borderStyle: 'solid',
                  textAlign: 'center',
                  alignSelf: 'center',
                  marginLeft: isAllowedMultiplier || isAllowedQnty ? 10 : 15,
                }}
                onBlur={() =>
                  isAllowedQnty &&
                  isModified &&
                  addOrder(data?.productVariantId)
                }
                onFocus={() => {
                  setFocusedInputId(data?.productVariantId);
                }}
              />
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  color: '#9295A5',
                  marginLeft: 5,
                }}
              >
                {baseUOM}
              </div>
            </div>
            {focusedInputId === data?.productVariantId && (
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 'bold',
                  color: colors.lightGrey.color,
                  fontFamily: 'Fira Sans',
                  marginTop: 6,
                  paddingLeft: 5,
                  marginLeft: 5,
                  fontStyle: 'italic',
                }}
              >
                Limit • {minOrderQty} - {maxOrderQty}
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                ...fontConfig.default.regular,
                fontSize: 14,
                color: colors.white.color,
                marginRight: '2%',
                marginLeft: '10%',
              }}
            >
              {data?.quantity}
            </div>
            <div
              style={{
                ...fontConfig.default.regular,
                fontSize: 14,
                color: colors.manatee.color,
              }}
            >
              {baseUOM}
            </div>
          </div>
        );
      },
    },
    {
      id: 'value',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 2,
              borderBottomColor: colors.charlestonGreen.secondary,
              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
              ...fontConfig.default.regular,
              fontSize: 12,
              color: colors.manatee.color,
              width: '34%',
            }}
          >
            Value (₹)
          </div>
        );
      },
      accessor: (data: OrderLine) => {
        const qnty =
          productQnty?.find((x) => x.id === parseInt(data?.productVariantId))
            ?.quantity ?? 0;
        return (
          <div
            style={{
              justifyContent: 'space-between',
              display: 'flex',
              alignItems: 'center',
              marginLeft: '10%',
              width: '80%',
            }}
          >
            <div
              style={{
                ...fontConfig.default.regular,
                fontSize: 14,
                color: colors.zonoWhite.color,
              }}
            >
              ₹
              {(
                qnty *
                Number(data?.discountedLinePriceWithTax ?? data?.unitPrice)
              ).toFixed(2)}
            </div>
            {/* <Icon
              name="arrow-right-circle-outline"
              type="material-community"
              color={colors.manatee.color}
              size={25}
              style={{ paddingRight: '2%' }}
            /> */}
            <Popup
              trigger={
                <img
                  src={SVGS.DownloadCircle}
                  style={{
                    cursor: 'pointer',
                    zIndex: 9999,
                    marginRight: '30px',
                  }}
                />
              }
              position={'bottom right'}
              on={'click'}
              closeOnDocumentClick
              contentStyle={{ zIndex: 99999 }}
            >
              <div
                style={{
                  backgroundColor: colors.blackLinearGradient.firstcolor,
                  borderRadius: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 520,
                  height: 120,
                  padding: 10,
                  boxShadow: '0px 0px 10px #00000040',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: colors.gunMetal.teritiary,
                    borderRadius: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 480,
                    height: 80,
                    padding: 20,
                  }}
                >
                  <div
                    style={{
                      textAlign: 'center',
                      fontSize: '12px',
                      lineHeight: '18px',
                      ...fontConfig.default.bold,
                      color: colors.yellow.color,
                    }}
                  >
                    Get 4 quantity free with 50
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '100%',
                      height: '100%',
                    }}
                  >
                    <div
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '40%',
                        height: '100%',
                        display: 'flex',
                      }}
                    >
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          ...fontConfig.default.regular,
                          color: colors.metallicSilver.color,
                        }}
                      >
                        Average Sales
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          ...fontConfig.default.regular,
                          color: colors.zonoWhite.color,
                        }}
                      >
                        10
                      </span>
                    </div>
                    <div
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '40%',
                        height: '100%',
                        display: 'flex',
                      }}
                    >
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          ...fontConfig.default.regular,
                          color: colors.metallicSilver.color,
                        }}
                      >
                        Closing Stock
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: '12px',
                          lineHeight: '18px',
                          ...fontConfig.default.regular,
                          color: colors.zonoWhite.color,
                        }}
                      >
                        50
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Popup>
          </div>
        );
      },
    },
  ];

  return (
    <View style={{ flex: 1, zIndex: -1 }}>
      <ReactTable
        columns={columns}
        data={orderLineData ?? []}
        isCustomer={false}
        navigation={() => {}}
        padding={10}
      />
    </View>
  );
};

export default OrderDetailsTable;
