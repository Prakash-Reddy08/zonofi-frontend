import { colors, fontConfig, ReactTable } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface CfaListProps {
  onOpenDrawer: (id: string) => void;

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
}

export const CfaList: React.FC<CfaListProps> = ({onOpenDrawer}) => {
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
          return;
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
                color: colors.white.color,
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
                color: colors.white.color,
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
                color: colors.white.color,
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
                color: colors.white.color,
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
                color: colors.white.color,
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
                color: colors.white.color,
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
                color: colors.white.color,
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
                color: colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data.postalCode}
            </p>
          </div>
        );
      },
    },
  ];
  const MOCK_DATA: MockCfa[] = [
    {
      id: '1',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '2',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '3',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '4',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '5',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '6',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '7',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '8',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '9',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '10',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '11',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '12',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '13',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
    {
      id: '14',
      locationCode: 'Hyd_Jhar0001',
      customer: 'Prabhkar Ace',
      address: 'Reddy, Near Malakpet, DSNR...',
      gst: '1235689721',
      pan: 'GIMPS7486A',
      supplier: 'Malakpet',
      state: 'TELANGANA',
      postalCode: '500060',
    },
  ];
  return (
    <View style={{ flex: 1 }}>
      <ReactTable
        columns={columns}
        data={MOCK_DATA}
        isCustomer={false}
        navigation={onOpenDrawer}
        padding={0}
        rowBorder={true}
      />
    </View>
  );
};

export default CfaList;
