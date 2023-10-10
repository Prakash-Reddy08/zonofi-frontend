import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  Cfa,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { UseTableConfigSelector, useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { Text, View } from 'react-native';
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
  const [sortDirection, setSortDirection] = useState('');
  const [sortBy, setSortBy] = useState('');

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

  const columnConfig =  UseTableConfigSelector('ProductsCfa');


  const columnsSet = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon
  );

  const getRowCellDataMap = (List: Cfa[]) => {
    return List.map((item) => {
      return {
        cfa: [
          item?.supplierName,
          <Text
            style={{
              color: colors.metallicSilver.primaryShade,
            }}
          >
            {`#${item?.cfaCode}`}
          </Text>,
        ],
        currentStock: '-' /* {`${item?.mobile.slice(3)}`} */,
      };
    });
  };

  return (
    <View style={{ flex: 1, margin: 20 }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          <View
            style={{
              borderWidth: 1,
              height: 35,
              borderColor: '#5281B080',
              flexDirection: 'row',
              borderRadius: 6,
              paddingHorizontal: 10,
              marginBottom: 14,
              alignItems: 'center',
              marginHorizontal: 20,
              marginVertical: 15,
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
            <AllInclusiveTable
              columns={columnsSet}
              data={getRowCellDataMap(cfaDetails)}
            />
          ) : cfaDetails?.length === 0 && value ? (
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
          ) : null}
        </>
      )}
    </View>
  );
};

export default ProductCfaList;
