import { colors, fontConfig, ReactTable } from '@zonofi/shared';
import React, { useState } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface CfaListProps {
  onOpenDrawer: (id: string) => void;
  data: MockCfa[];
  onEditPress: (id: string) => void;
}
interface MockCfa {
  id: string;
  locationCode: string;
  customer: string;
  address: string;
  gst: string;
  pan: string;
  supplier: string;
  state: string;
  postalCode: string;
  color?: string;
}

export const CfaList: React.FC<CfaListProps> = ({
  onOpenDrawer,
  data,
  onEditPress,
}) => {
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Location Code':
          return '9vw';
        case 'Customer Name':
          return '9vw';
        case 'Address':
          return '9vw';
        case 'GST Number':
          return '9vw';
        case 'Pan':
          return '9vw';
        case 'Supplier Name':
          return '9vw';
        case 'State':
          return '9vw';
        case 'Postal Code':
          return '9vw';
        default:
          return '4vw';
      }
    };
    const paddingLeft = headerText === 'Location Code' ? 10 : 0;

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
            fontSize: 12,
            color: colors.manatee.color,
            ...fontConfig.default.regular,
          }}
        >
          {headerText}
        </p>
      </div>
    );
  };
  const columns = [
    {
      id: 'locationCode',
      Header: () => tableHeader('Location Code'),
      accessor: (data: MockCfa) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: data?.color ?? colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data.locationCode}
            </p>
          </div>
        );
      },
    },
    {
      id: 'customer',
      Header: () => tableHeader('Customer Name'),
      accessor: (data: MockCfa) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: data?.color ?? colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data.customer}
            </p>
          </div>
        );
      },
    },
    {
      id: 'address',
      Header: () => tableHeader('Address'),
      accessor: (data: MockCfa) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: data?.color ?? colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data.address}
            </p>
          </div>
        );
      },
    },
    {
      id: 'gst',
      Header: () => tableHeader('GST Number'),
      accessor: (data: MockCfa) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: data?.color ?? colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data.gst}
            </p>
          </div>
        );
      },
    },
    {
      id: 'pan',
      Header: () => tableHeader('Pan'),
      accessor: (data: MockCfa) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: data?.color ?? colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data.pan}
            </p>
          </div>
        );
      },
    },
    {
      id: 'supplier',
      Header: () => tableHeader('Supplier Name'),
      accessor: (data: MockCfa) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: data?.color ?? colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data.supplier}
            </p>
          </div>
        );
      },
    },
    {
      id: 'state',
      Header: () => tableHeader('State'),
      accessor: (data: MockCfa) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: data?.color ?? colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data.state}
            </p>
          </div>
        );
      },
    },
    {
      id: 'postalcode',
      Header: () => tableHeader('Postal Code'),
      accessor: (data: MockCfa) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: data?.color ?? colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data.postalCode}
            </p>
          </div>
        );
      },
    },
    {
      id: 'edit',
      Header: () => tableHeader(''),
      accessor: (data: MockCfa) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '4vw',
              paddingLeft: 10,
            }}
          >
            <Icon
              type={'feather'}
              name={'edit-2'}
              size={20}
              color={colors.white.color}
              onPress={() => onEditPress(data.id)}
            />
          </div>
        );
      },
    },
  ];
  return (
    <View style={{ flex: 1, height: '90vh' }}>
      <ReactTable
        columns={columns}
        data={data}
        isCustomer={false}
        navigation={onOpenDrawer}
        padding={0}
        rowBorder={true}
      />
    </View>
  );
};

export default CfaList;
