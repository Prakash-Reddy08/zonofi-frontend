/* eslint-disable-next-line */
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  Cfa,
  CustomerData,
  SchemeCfa,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { UseTableConfigSelector, useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  fontConfig,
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

export interface SchemeCfaListProps {
  data: SchemeCfa[];
  isLoading: boolean;
}

export const SchemeCfaList: React.FC<SchemeCfaListProps> = ({
  data,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [value, setValue] = useState('');
  const [cfaDetails, setCfaDetails] = useState(data);
  const [sortDirection, setSortDirection] = useState('');
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    if (value !== '') {
      let result = cfaDetails?.filter(
        (x) =>
          x?.supplierName.toLowerCase().includes(value.toLowerCase()) ||
          x?.fulfillmentLocationCode.toLowerCase().includes(value.toLowerCase())
      );
      setCfaDetails(result);
    } else {
      setCfaDetails(data);
    }
  }, [value]);

  const columnConfig =  UseTableConfigSelector('SchemesCfa');

  const columnsSet = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon
  );

  const getRowCellDataMap = (List: SchemeCfa[]) => {
    return List?.map((item) => {
      return {
        cfa: [
          item?.supplierName,
          <Text
            style={{
              color: colors.metallicSilver.primaryShade,
            }}
          >
            {`#${item?.fulfillmentLocationCode}`}
          </Text>,
        ],
        currentStock: '-' /* {`${item?.mobile.slice(3)}`} */,
      };
    });
  };

  return (
    <View style={{ flex: 1, maxHeight: '85%' }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <>
          {/* {!_.isEmpty(cfaDetails) ? (
            <> */}
          <View
            style={{
              borderWidth: 1,
              height: 35,
              borderColor: '#5281B080',
              flexDirection: 'row',
              borderRadius: 6,
              paddingHorizontal: 10,
              marginTop: 20,
              marginLeft: 15,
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
              style={{ width: '100%' }}
              theme={{
                colors: {
                  primary: colors.transparent.color,
                  text: theme.text.primary,
                  accent: colors.transparent.color,
                  background: colors.transparent.color,
                },
                fonts: {
                  regular: { fontFamily: theme.fontConfig.semiBold.fontFamily },
                },
              }}
              underlineColor={colors.transparent.color}
              value={value}
              onChangeText={(txt) => {
                setValue(txt);
              }}
            />
          </View>
          <View style={{ width: '94%', marginLeft: 15, marginTop: 10 }}>
          <AllInclusiveTable
            columns={columnsSet}
            data={getRowCellDataMap(cfaDetails)}
          />
          </View>
        </>
        //   ) : (
        //     <View
        //       style={{
        //         justifyContent: 'center',
        //         alignItems: 'center',
        //         marginTop: '50%',
        //       }}
        //     >
        //       <EmptyView
        //         image={SVGS.NoCFA}
        //         header={'No CFAs linked for the Product'}
        //         subHeader={''}
        //       />
        //     </View>
        //   )}
        // </>
      )}
    </View>
  );
};

export default SchemeCfaList;
