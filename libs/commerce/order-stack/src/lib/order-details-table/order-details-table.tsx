import {
  getActiveOrder,
  getPrincipalWorkspaceDetails,
  OrderLine,
  useAddItemsToOrderMutation,
  useGetProductsDetailsMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, ReactTable } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { ActivityIndicator } from 'react-native-paper';
import { SVGS } from '../../../../Assets';
import Popup from 'reactjs-popup';

interface OrderDetailsTableProps {
  // orderStatus: 'draft' | 'submitted' | 'confirmed' | 'billed';
  orderStatus: string;
  orderlineData: OrderLine[];
}

interface ProductQnty {
  id: number;
  quantity: number;
  update: boolean;
  addLoading?: boolean;
}

export const OrderDetailsTable: React.FC<OrderDetailsTableProps> = ({
  orderStatus,
  orderlineData,
}) => {
  const [getProductDetails, ProductDetailsResponse] =
    useGetProductsDetailsMutation();
  const [addToOrder, addToOrderResponse] = useAddItemsToOrderMutation();
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const getOrderDetails = useAppSelector(getActiveOrder);
  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  useEffect(() => {
    setProductQnty(
      orderlineData?.map((product) => {
        return {
          id: parseInt(product?.productVariantId),
          quantity: product?.quantity,
          update: false,
        };
      })
    );
    const productVariantIds = orderlineData?.map((product) =>
      parseInt(product?.productVariantId)
    );
    getProductDetails({
      body: { productVariantIds },
      workspaceId: principalWorkspaceDetails?.sellerId,
    });
  }, [orderlineData]);

  const updateQuantity = (productId, value) => {
    setProductQnty(
      productQnty.map((x) => {
        return x.id === parseInt(productId)
          ? {
              ...x,
              quantity: parseInt(value.length === 0 ? 0 : value),
              update: x.quantity !== value,
            }
          : x;
      })
    );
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
      setUpdateQuantityLoading();
    }
  }, [addToOrderResponse]);

  const columns = [
    {
      id: 'sku',
      Header: () => {
        return (
          <div
            style={{
              borderBottomWidth: 2,
              borderBottomColor: '#292933',

              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
              fontSize: 12,
              color: '#9295a5',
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
              fontFamily: 'Fira Sans',
              fontSize: 14,
              color: '#FFFFFF',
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
              borderBottomColor: '#292933',
              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
              fontSize: 12,
              color: '#9295a5',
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
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: '#FFFFFF',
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
              borderBottomColor: '#292933',
              justifyContent: 'right',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
              fontSize: 12,
              color: '#9295a5',
              paddingRight: '10%',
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
              justifyContent: 'right',
              display: 'flex',
              alignItems: 'center',
              width: '94%',
            }}
          >
            {false ? (
              <div
                style={{
                  flexDirection: 'row',
                  display: 'flex',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Fira Sans',
                    fontSize: 14,
                    color: '#9295A5',
                    textDecoration: 'line-through',
                    marginRight: 20,
                  }}
                >
                  ₹{data?.unitPrice}
                </div>
                <div
                  style={{
                    fontFamily: 'Fira Sans',
                    fontSize: 14,
                    color: '#FFFFFF',
                  }}
                >
                  {0}
                </div>
              </div>
            ) : (
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  color: '#FFFFFF',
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
              borderBottomColor: '#292933',
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
              fontSize: 12,
              color: '#9295a5',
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
                (!_.isUndefined(updateQuantityLoading) ? (
                  updateQuantityLoading ? (
                    <ActivityIndicator
                      color={colors.white.color}
                      size={20}
                      style={{ marginLeft: -20 }}
                    />
                  ) : (
                    <Icon
                      type="material"
                      name="check-circle"
                      color={colors.munsellGreen.color}
                      size={20}
                      style={{ marginLeft: -20 }}
                    />
                  )
                ) : null)}

              <input
                onChange={(e) => {
                  updateQuantity(data?.productVariantId, e.target.value);
                }}
                value={qnty}
                style={{
                  width: 47,
                  height: 30,
                  display: 'inline-block',
                  padding: 3,
                  borderColor:
                    changeQuantity && isAllowedQnty
                      ? colors.munsellGreen.color
                      : isAllowedMultiplier
                      ? colors.venetianRed.color
                      : colors.borderGray.secondary,
                  borderWidth: 2,
                  borderRadius: 8,
                  color: '#FFFFFF',
                  outline: 'none',
                  backgroundColor: colors.borderGray.firstColor,
                  borderStyle: 'solid',
                  textAlign: 'center',
                  alignSelf: 'center',
                  marginLeft: isAllowedMultiplier || isAllowedQnty ? 10 : 15,
                }}
                onBlur={() => isAllowedQnty && addOrder(data?.productVariantId)}
              />
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  color: '#9295A5',
                  marginLeft: 5,
                }}
              >
                {'PCS'}
              </div>
            </div>
            {(minOrderQty > qnty || qnty > maxOrderQty) && (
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
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: '#FFFFFF',
                marginRight: '2%',
                marginLeft: '10%',
              }}
            >
              {data?.quantity}
            </div>
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: '#9295A5',
              }}
            >
              {'PCS'}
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
              borderBottomColor: '#292933',
              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
              fontSize: 12,
              color: '#9295a5',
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
              marginLeft: '7%',
              width: '80%',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: '#FFFFFF',
                paddingLeft: '5%',
              }}
            >
              ₹{(qnty * Number(data?.unitPrice)).toFixed(2)}
            </div>
            {/* <Icon
              name="arrow-right-circle-outline"
              type="material-community"
              color="#9295A5"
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
                      fontFamily: 'Fira Sans',
                      fontWeight: 'bold',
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
                          fontFamily: 'Fira Sans',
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
                          fontFamily: 'Fira Sans',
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
                          fontFamily: 'Fira Sans',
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
                          fontFamily: 'Fira Sans',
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
    <View style={{ flex: 1 }}>
      <ReactTable
        columns={columns}
        data={orderlineData ?? []}
        isCustomer={false}
        navigation={() => {}}
        padding={10}
      />
    </View>
  );
};

export default OrderDetailsTable;
