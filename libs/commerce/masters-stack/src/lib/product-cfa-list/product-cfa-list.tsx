import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { Cfa } from '@zonofi/seller-rtk-store';
import {
  colors,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface ProductCfaListProps {
  data: Cfa[];
  isLoading: boolean;
  type: string;
}

export const ProductCfaList: React.FC<ProductCfaListProps> = ({
  data,
  isLoading,
  type,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [value, setValue] = useState('');
  const [cfaDetails, setCfaDetails] = useState(data);
  useEffect(() => {
    if (value !== '') {
      const result = data?.filter(
        (x) =>
          x?.supplierName.toLowerCase().includes(value.toLowerCase()) ||
          (x?.cfaCode && x?.cfaCode.toLowerCase().includes(value.toLowerCase()))
      );
      setCfaDetails(result);
    } else {
      setCfaDetails(data);
    }
  }, [value]);

  useEffect(() => {
    setCfaDetails(data);
  }, [data]);
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'CFA Name & ID':
          return '10vw';
        case 'Current Stock':
          return '10vw';
        default:
          return '5vw';
      }
    };
    const sortByList = ['Current Stock'];
    const paddingLeft = headerText === 'CFA Name & ID' ? 8 : 0;
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
          paddingLeft: paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img src={SVGS.SortIcon} style={{ marginLeft: 10 }} />
            </>
          ) : (
            <>{headerText}</>
          )}
        </p>
      </div>
    );
  };

  const columns = [
    {
      id: 'cfa',
      Header: () => tableHeader('CFA Name & ID'),
      accessor: (data: Cfa) => {
        return (
          <div
            style={{
              width: '10vw',
              flexDirection: 'column',
              alignItems: 'flex-start',
              paddingLeft: 8,
            }}
          >
            <p
              style={{
                fontFamily: theme.fontConfig.bold.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
                margin: 0,
                padding: 0,
                marginBottom: 3,
              }}
            >
              {data?.supplierName}
            </p>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: colors.metallicSilver.primaryShade,
                margin: 0,
                padding: 0,
                marginBottom: 3,
              }}
            >
              {`#${data?.cfaCode}`}
            </p>
          </div>
        );
      },
    },
    {
      id: 'stock',
      Header: () => tableHeader('Current Stock'),
      accessor: (data: Cfa) => {
        return (
          <div
            style={{
              width: '10vw',
              justifyContent: 'flex-start',
              flexDirection: 'row',
            }}
          >
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {/* {`${data?.mobile.slice(3)}`} */}
            </p>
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
        <>
          <View
            style={{
              width: wp(33),
              borderWidth: 1,
              height: 35,
              borderColor: '#5281B080',
              flexDirection: 'row',
              borderRadius: 6,
              paddingHorizontal: 10,
              marginVertical: 14,
              alignItems: 'center',
            }}
          >
            <Icon
              type={'feather'}
              name={'search'}
              size={20}
              style={{ marginRight: 10 }}
              color={colors.gray.primary}
            />
            <TextInput
              style={{ width: '90%' }}
              theme={{
                colors: {
                  primary: colors.transparent.color,
                  text: theme.text.primary,
                  accent: colors.transparent.color,
                  background: colors.transparent.color,
                  placeholder: '#1D1D2240',
                },
                fonts: {
                  regular: {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                  },
                },
              }}
              underlineColor={colors.transparent.color}
              value={value}
              onChangeText={(txt) => {
                setValue(txt);
              }}
              placeholder={'Search by CFA name or Id'}
            />
          </View>
          {!_.isEmpty(cfaDetails) ? (
            <ReactTable
                columns={columns}
                data={cfaDetails ?? []}
                isCustomer={false}
                navigation={() => {}}
                padding={6}
              />
          ) : cfaDetails?.length === 0 && value  ? (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: '50%',
              }}
            >
              <EmptyView
                image={SVGS.NoCFA}
                header={`No CFAs are linked to the ${type}`}
                subHeader={''}
                action={{ text: 'Clear search', function: () => setValue('') }}
              />
            </View>
          ): null}
        </>
      )}
    </View>
  );
};

export default ProductCfaList;
