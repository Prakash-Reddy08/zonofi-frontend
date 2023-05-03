import {
  colors,
  fontConfig,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface CustomerListProps {
  data: CustomerData[];
  isLoading: boolean;
}

export interface CustomerData {
  id: string;
  customerName: string;
  customerCode: string;
  mobile: string;
}

export const CustomerList: React.FC<CustomerListProps> = ({
  data,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Customers Name & ID':
          return '13vw';
        case 'Mobile Number':
          return '13vw';
        default:
          return '5vw';
      }
    };

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: colors.manatee.color,
            // ...fontConfig.default.regular,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {headerText}
        </div>
      </div>
    );
  };

  const columns = [
    {
      id: 'customer',
      Header: () => tableHeader('Customers Name & ID'),
      accessor: (data: CustomerData) => {
        return (
          <div style={{ width: '13vw', flexDirection: 'column' }}>
            <div
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.customerName}
            </div>
            <div
              style={{
                ...fontConfig.default.regular,
                fontSize: 14,
                color: colors.manatee.color,
              }}
            >
              {`#${data?.customerCode}`}
            </div>
          </div>
        );
      },
    },
    {
      id: 'mobile',
      Header: () => tableHeader('Mobile Number'),
      accessor: (data: CustomerData) => {
        return (
          <div style={{ width: '13vw' }}>
            <div
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {`${data?.mobile.slice(3)}`}
            </div>
          </div>
        );
      },
    },
    {
      id: 'edit',
      Header: () => tableHeader(''),
      accessor: () => {
        return (
          <div style={{ width: '5vw' }}>
            <div
              style={{
                backgroundColor: theme.button.primary,
                borderRadius: 6,
                paddingLeft: 20,
                paddingRight: 20,
                paddingTop: 10,
                paddingBottom: 10,
                marginTop: 10,
                marginBottom: 10,
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: theme.fontConfig.medium.fontFamily,
                  fontSize: 12,
                  color: colors.white.color,
                  textAlign: 'center',
                }}
              >
                Edit
              </div>
            </div>
          </div>
        );
      },
    },
  ];

  return (
    <View style={{ flex: 1, maxHeight: '85%' }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <ReactTable
          columns={columns}
          data={data ?? []}
          isCustomer={false}
          rowBorder={false}
          navigation={() => {}}
          padding={4}
        />
      )}
    </View>
  );
};

export default CustomerList;
