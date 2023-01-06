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
          productVariantId: pId,
          quantity:
            productQnty.find((x) => x.id === parseInt(pId))?.quantity ?? 0,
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
            {/* {data.offerPrice && (
                <Icon
                  name="brightness-percent"
                  type="material-community"
                  color="#A39B36"
                  size={20}
                />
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
                color: '#FFFFFF',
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
                color: '#9295A5',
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
        padding={15}
      />
    </View>
  );
};

export default OrderDetailsTable;
