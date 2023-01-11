import {
  getActiveOrder,
  getPrincipalWorkspaceDetails,
  OrderLine,
  useAddItemsToOrderMutation,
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
import { color } from 'react-native-reanimated';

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
              borderBottomColor: colors.chalestonGreen.secondary,

              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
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
              fontFamily: 'Fira Sans',
              fontSize: 14,
              color: colors.zonoWhite.color,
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
              borderBottomColor: colors.chalestonGreen.secondary,
              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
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
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: colors.zonoWhite.color,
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
              borderBottomColor: colors.chalestonGreen.secondary,
              justifyContent: 'right',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
              fontSize: 12,
              color: colors.manatee.color,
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
                    color: colors.manatee.color,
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
                    color: colors.zonoWhite.color,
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
                  color: colors.zonoWhite.color,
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
              borderBottomColor: colors.chalestonGreen.secondary,
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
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

        return orderStatus === 'PaymentAuthorized' ? (
          <div
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-start',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <input
              onChange={(e) => {
                updateQuantity(data?.productVariantId, e.target.value);
              }}
              value={qnty}
              style={{
                width: '15%',
                display: 'inline-block',
                padding: 10,
                paddingRight: 0,
                borderColor: changeQuantity
                  ? colors.munsellGreen.color
                  : colors.borderGray.secondary,
                borderWidth: 1,
                borderRadius: 6,
                color: colors.zonoWhite.color,
                marginRight: '1%',
                outline: 'none',
                marginLeft: '45%',
                backgroundColor: colors.borderGray.firstColor,
              }}
              onBlur={() => addOrder(data?.productVariantId)}
            />
            {changeQuantity &&
              (!_.isUndefined(updateQuantityLoading) ? (
                updateQuantityLoading ? (
                  <ActivityIndicator color={colors.white.color} size={15} />
                ) : (
                  <Icon
                    type="material"
                    name="check-circle"
                    color={colors.munsellGreen.color}
                    size={15}
                  />
                )
              ) : null)}
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: colors.manatee.color,
              }}
            >
              {'PCS'}
            </div>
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
                color: colors.zonoWhite.color,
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
                color: colors.manatee.color,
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
              borderBottomColor: colors.chalestonGreen.secondary,
              justifyContent: 'left',
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'Fira Sans',
              fontWeight: 500,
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
              marginLeft: '7%',
              width: '80%',
            }}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                color: colors.zonoWhite.color,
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
    <View style={{ flex: 1, zIndex: -1 }}>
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
