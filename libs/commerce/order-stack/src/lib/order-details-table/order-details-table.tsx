import {
  getActiveOrder,
  OrderLine,
  useAddItemsToOrderMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { currencyFormat, ReactTable } from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface OrderDetailsTableProps {
  orderStatus: 'draft' | 'submitted' | 'confirmed' | 'billed';
  orderlineData: OrderLine[];
}

interface ProductQnty {
  id: number;
  quantity: number;
}

export const OrderDetailsTable: React.FC<OrderDetailsTableProps> = ({
  orderStatus,
  orderlineData,
}) => {
  const [addToOrder, addToOrderResponse] = useAddItemsToOrderMutation();
  console.log(orderlineData, 'kokokokp');
  const [productQnty, setProductQnty] = useState<ProductQnty[]>([]);
  const getOrderDetails = useAppSelector(getActiveOrder);

  const updateQuantity = (productId, value) => {
    setProductQnty(
      productQnty.map((x) => {
        return x.id === productId
          ? { ...x, quantity: parseInt(value.length === 0 ? 0 : value) }
          : x;
      })
    );

    if (getOrderDetails.sellerWorkspaceId && getOrderDetails.id) {
      addToOrder({
        body: {
          orderId: getOrderDetails.id.toString(),
          productVariantId: productId,
          quantity: parseInt(value),
        },
        workspaceId: getOrderDetails?.sellerWorkspaceId,
      });
    }
  };

  const columns = useMemo(
    () => [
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
        accessor: (data) => {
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
              }}
            >
              {true ? (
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
        accessor: (data) => {
          return orderStatus === 'draft' || orderStatus === 'submitted' ? (
            <div
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <input
                onChange={(e) =>
                  updateQuantity(data?.productVariantId, e.target.value)
                }
                type={'number'}
                name="quantity"
                value={data.quantity}
                min="0"
                style={{
                  width: '15%',
                  display: 'inline-block',
                  backgroundColor: 'transparent',
                  padding: 10,
                  paddingRight: 0,
                  borderColor: '#9295A580',
                  borderWidth: 1,
                  borderRadius: 6,
                  color: '#FFFFFF',
                  marginRight: '1%',
                  marginLeft: '45%',
                }}
              />
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  color: '#9295A5',
                }}
              >
                {addToOrderResponse?.isSuccess
                  ? addToOrderResponse?.data?.orderLine?.quantity
                  : data?.quantity}{' '}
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
                  marginRight: '10%',
                  marginLeft: '10%',
                }}
              >
                {addToOrderResponse?.isSuccess
                  ? addToOrderResponse?.data?.orderLine?.quantity
                  : data?.quantity}
              </div>
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  color: '#9295A5',
                }}
              >
                {data?.unitPrice}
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
              }}
            >
              Value (₹)
            </div>
          );
        },
        accessor: (data: OrderLine) => {
          return (
            <div
              style={{
                justifyContent: 'space-between',
                display: 'flex',
                alignItems: 'center',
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
                ₹{data?.linePriceWithTax}
              </div>
              <Icon
                name="arrow-right-circle-outline"
                type="material-community"
                color="#9295A5"
                size={25}
                style={{ paddingRight: '2%' }}
              />
            </div>
          );
        },
      },
    ],
    []
  );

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
