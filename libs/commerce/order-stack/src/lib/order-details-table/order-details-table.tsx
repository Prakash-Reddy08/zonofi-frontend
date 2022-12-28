import { ReactTable } from '@zonofi/seller-components';
import { currencyFormat } from '@zonofi/seller-helpers';
import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface OrderDetailsTableProps {
  orderStatus: 'draft' | 'submitted' | 'confirmed' | 'billed';
}

interface orderData {
  sku: string;
  title: string;
  price: number;
  offerPrice?: number;
  quantity: number;
  unit: string;
  value: number;
}

const MOCK_DATA = [
  {
    sku: '834AE36442',
    title: 'Goodknight Active +Coil (Low Smoke )',
    price: 200,
    offerPrice: 175,
    quantity: 46,
    unit: 'DZ',
    value: 1137740,
  },
  {
    sku: '834AE36443',
    title: 'Goodknight Cool Gel',
    price: 175,
    quantity: 34,
    unit: 'CSE',
    value: 1137740,
  },
  {
    sku: '834AE36444',
    title: 'Goodknight Fabric Roll -on',
    price: 175,
    quantity: 67,
    unit: 'DZ',
    value: 1137740,
  },
  {
    sku: '834AE36445',
    title: 'Goodknight Fast Card',
    price: 200,
    offerPrice: 175,
    quantity: 12,
    unit: 'CSE',
    value: 1137740,
  },
  {
    sku: '834AE36446',
    title: 'Goodknight Gold Flash',
    price: 175,
    quantity: 34,
    unit: 'DZ',
    value: 1137740,
  },
  {
    sku: '834AE36447',
    title: 'Goodknight Green Shakti Coil',
    price: 175,
    quantity: 57,
    unit: 'CSE',
    value: 1137740,
  },
  {
    sku: '834AE36448',
    title: 'Goodknight Jumbo /Mini -Jumbo Coil',
    price: 175,
    quantity: 89,
    unit: 'DZ',
    value: 1137740,
  },
  {
    sku: '834AE36449',
    title: 'Goodknight Mosquito Repellant Cream',
    price: 200,
    offerPrice: 175,
    quantity: 89,
    unit: 'CSE',
    value: 1137740,
  },
];

export const OrderDetailsTable: React.FC<OrderDetailsTableProps> = ({
  orderStatus,
}) => {
  const [data, setData] = useState(MOCK_DATA);

  useEffect(() => {
    const data = MOCK_DATA.map((object) => {
      return { ...object, id: object.sku };
    });
    setData(data);
  }, [MOCK_DATA]);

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
        accessor: (data: orderData) => {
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
              {data.sku}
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
        accessor: (data: orderData) => {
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
                {data.title}
              </div>
              {data.offerPrice && (
                <Icon
                  name="brightness-percent"
                  type="material-community"
                  color="#A39B36"
                  size={20}
                />
              )}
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
        accessor: (data: orderData) => {
          return (
            <div
              style={{
                justifyContent: 'right',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {data.offerPrice ? (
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
                    {currencyFormat.format(data.price)}
                  </div>
                  <div
                    style={{
                      fontFamily: 'Fira Sans',
                      fontSize: 14,
                      color: '#FFFFFF',
                    }}
                  >
                    {currencyFormat.format(data.offerPrice)}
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
                  {currencyFormat.format(data.price)}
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
        accessor: (data: orderData) => {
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
                {data.unit}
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
                {data.quantity}
              </div>
              <div
                style={{
                  fontFamily: 'Fira Sans',
                  fontSize: 14,
                  color: '#9295A5',
                }}
              >
                {data.unit}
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
        accessor: (data: orderData) => {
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
                {currencyFormat.format(data.value)}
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
    <View style={{ flex: 1, paddingRight: '3%' }}>
      <ReactTable
        columns={columns}
        data={data}
        isCustomer={false}
        navigation={() => {}}
        padding={15}
      />
    </View>
  );
};

export default OrderDetailsTable;
