/* eslint-disable-next-line */
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { Cfa, CustomerData } from '@zonofi/seller-rtk-store';
import {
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
  data: Cfa[];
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
            fontSize: 14,
            color: colors.manatee.color,
            // ...fontConfig.default.regular,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              <p>
                {headerText}
                <img src={SVGS.SortIcon} style={{ marginLeft: 3 }} alt="" />
              </p>
            </>
          ) : (
            <p>{headerText}</p>
          )}
        </div>
      </div>
    );
  }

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
            }}
          >
            <div
              style={{
                fontFamily: theme.fontConfig.bold.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.supplierName}
            </div>
            <div
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: colors.metallicSilver.primaryShade,
              }}
            >
              {`#${data?.fulfillmentLocationCode}`}
            </div>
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
            <div
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              -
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

              <ReactTable
                columns={columns}
                data={cfaDetails ?? []}
                isCustomer={false}
                // rowBorder={false}
                navigation={() => { }}
                padding={5}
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
}

export default SchemeCfaList;
