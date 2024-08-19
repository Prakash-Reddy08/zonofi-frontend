import { titleTruncate } from '@zonofi/common';
import { Location } from '@zonofi/seller-rtk-store';
import { colors, fontConfig, ReactTable, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */

export interface UpdateProps {
  id: string;
  cfaCode: string;
}

export interface CfaListProps {
  onOpenDrawer: (obj: UpdateProps) => void;
  data: Location[];
}

export const CfaList: React.FC<CfaListProps> = ({ onOpenDrawer, data }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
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
          return '6vw';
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
            fontFamily: theme.fontConfig.regular.fontFamily,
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
      accessor: (data: Location) => {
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
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data.fulfillmentLocationCode}
            </p>
          </div>
        );
      },
    },
    {
      id: 'address',
      Header: () => tableHeader('Address'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {titleTruncate(data.fulfillmentAddress, 25)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'gst',
      Header: () => tableHeader('GST Number'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data.GSTNumber}
            </p>
          </div>
        );
      },
    },
    {
      id: 'pan',
      Header: () => tableHeader('Pan'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data.PAN}
            </p>
          </div>
        );
      },
    },
    {
      id: 'supplier',
      Header: () => tableHeader('Supplier Name'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data.supplierName}
            </p>
          </div>
        );
      },
    },
    {
      id: 'state',
      Header: () => tableHeader('State'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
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
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data.postalCode}
            </p>
          </div>
        );
      },
    },
    {
      id: 'details',
      Header: () => tableHeader(''),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '6vw',
              alignItems: 'center',
            }}
            onClick={() =>
              onOpenDrawer({
                id: data.id,
                cfaCode: data.fulfillmentLocationCode,
              })
            }
          >
            <p
              style={{
                fontSize: 12,
                color: colors.mayaBlue.color,
                ...fontConfig.default.semiBold,
              }}
            >
              View Details
            </p>
            <Icon
              type={'font-awesome5'}
              name={'arrow-circle-right'}
              size={10}
              color={colors.mayaBlue.color}
              style={{ marginLeft: 4 }}
            />
          </div>
        );
      },
    },
  ];
  return (
    <View
      // @ts-ignore
      style={{ flex: 1, height: '90vh' }}
    >
      <ReactTable
        columns={columns}
        data={data ? data : []}
        isCustomer={false}
        navigation={() => {}}
        padding={4}
        rowBorder={true}
      />
    </View>
  );
};

export default CfaList;
