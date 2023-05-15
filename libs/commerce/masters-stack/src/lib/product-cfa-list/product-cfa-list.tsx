import { CustomerData } from '@zonofi/seller-rtk-store';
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
export interface ProductCfaListProps {
  data: CustomerData[];
  isLoading: boolean;
}

export const ProductCfaList: React.FC<ProductCfaListProps> = ({
  data,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'CFA Name & ID':
          return '20vw';
        case 'Current Stock':
          return '20vw';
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
          marginLeft: '1vw',
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: theme.text.primary,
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
      id: 'cfa',
      Header: () => tableHeader('CFA Name & ID'),
      accessor: (data: CustomerData) => {
        return (
          <div style={{ width: '20vw', flexDirection: 'column' }}>
            <div
              style={{
                fontFamily: theme.fontConfig.bold.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {/* {data?.customerName} */}
            </div>
            <div
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: colors.manatee.color,
              }}
            >
              {/* {`#${data?.customerCode}`} */}
            </div>
          </div>
        );
      },
    },
    {
      id: 'stock',
      Header: () => tableHeader('Current Stock'),
      accessor: (data: CustomerData) => {
        return (
          <div style={{ width: '20vw' }}>
            <div
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {/* {`${data?.mobile.slice(3)}`} */}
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
          data={[]}
          isCustomer={false}
          // rowBorder={false}
          navigation={() => {}}
          padding={4}
        />
      )}
    </View>
  );
};

export default ProductCfaList;
