/* eslint-disable-next-line */
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  Cfa,
  CustomerData,
  SchemeCfa,
  getConfigByTableKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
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
import { View } from 'react-native';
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

  const columnConfig = useAppSelector(getConfigByTableKey('productsCfa'));

  const columnsSet = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon
  );

  const getRowCellDataMap = (List: SchemeCfa[]) => {
    return List.map((item) => {
      return {
        cfa: (
          <div
            style={{
              width: '10vw',
              flexDirection: 'column',
              alignItems: 'flex-start',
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
              {item?.supplierName}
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
              {`#${item?.fulfillmentLocationCode}`}
            </p>
          </div>
        ),
        currentStock: (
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
              {/* {`${item?.mobile.slice(3)}`} */}
            </p>
          </div>
        ),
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
              width: wp(33),
              borderWidth: 1,
              height: 35,
              borderColor: '#5281B080',
              flexDirection: 'row',
              borderRadius: 6,
              paddingHorizontal: 10,
              marginTop: 20,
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
          <AllInclusiveTable
            columns={columnsSet}
            data={getRowCellDataMap(cfaDetails)}
          />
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
