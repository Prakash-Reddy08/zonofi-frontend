import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  CfaCustomerData,
  RemoveRequest,
  useRemoveCustomerFromCfaAndDivisionMutation,
} from '@zonofi/seller-rtk-store';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import {
  colors,
  fontConfig,
  hash,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
import { white } from 'react-native-paper/lib/typescript/styles/colors';
/* eslint-disable-next-line */
export interface CfaCustomerListProps {
  data: CfaCustomerData[];
  isLoading: boolean;
}
let c = 0;

export const CfaCustomerList: React.FC<CfaCustomerListProps> = ({
  data,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [selectDivisionId, setSelectDivisionId] = useState('');
  const [value, setValue] = useState('');
  const [cfaDetails, setCfaDetails] = useState<CfaCustomerData[]>(data);
  useEffect(() => {
    if (value !== '') {
      let result = data?.filter(
        (x) =>
          x?.customerName.toLowerCase().includes(value.toLowerCase()) ||
          x?.customerCode.toLowerCase().includes(value.toLowerCase())
      );
      setCfaDetails(result);
    } else {
      setCfaDetails(data);
    }
  }, [value]);

  useEffect(() => {
    setCfaDetails(data);
  },[data])
  const backGrounds = [
    { background: '#DBD1F5', color: '#24118A' },
    { background: '#EFFBDA', color: '#7AA049' },
    { background: '#F6DDD4', color: '#A38E4E' },
    { background: '#DEF0FC', color: '#862E29' },
    { background: '#FDF6D6', color: '#5E9A75' },
    { background: '#F9E9D4', color: '#8D532F' },
    { background: '#F1D5D6', color: '#862E29' },
    { background: '#F1EFE6', color: '#A38E4E' },
    { background: '#DFFBEF', color: '#5E9A75' },

    // // '#EED3E9',
    // colors.colorVarient.varientA,
    // colors.colorVarient.varientC,
    // colors.colorVarient.varientD,
    // colors.colorVarient.varientE,
    // colors.colorVarient.varientF,
    // colors.colorVarient.varientG,
    // colors.colorVarient.varientH,
    // colors.colorVarient.varientI,
    // colors.colorVarient.varientJ,
    // colors.colorVarient.varientK,
    // colors.colorVarient.varientB,
  ];
  const getTag = (mainText: string, truncate: number, styleType: number) => {
    const bgColor = backGrounds[hash(mainText, backGrounds.length)];
    const width = styleType === 0 ? 80 : 'auto';
    c += 1;
    return (
      <View
        style={[
          { backgroundColor: bgColor?.background },
          styles.tagContainer,
          { width },
        ]}
      >
        <Text style={[styles.tagText, { color: bgColor?.color }]}>
          {titleTruncate(mainText, truncate)}
        </Text>
      </View>
    );
  };

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Customers Name & ID':
          return '13vw';
        case 'Mobile Number':
          return '13vw';
        case 'Divisions':
          return '7vw';
        default:
          return '5vw';
      }
    };
    let paddingLeft = headerText === 'Customers Name & ID' ? 8 : 0;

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
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {headerText}
        </p>
      </div>
    );
  };

  const columns = [
    {
      id: 'customer',
      Header: () => tableHeader('Customers Name & ID'),
      accessor: (data: CfaCustomerData) => {
        return (
          <div
            style={{
              width: '13vw',
              flexDirection: 'column',
              zIndex: 9999999,
              paddingLeft: 8,
            }}
          >
            <p
              style={{
                fontFamily: theme.fontConfig.bold.fontFamily,
                fontSize: 16,
                color: theme.text.primary,
                width: '9vw',
                margin: 0,
                padding: 0,
                marginBottom: 3,
              }}
            >
              {data?.customerName}
            </p>
            <p
              style={{
                ...fontConfig.default.regular,
                fontSize: 16,
                color: colors.manatee.color,
                margin: 0,
                padding: 0,
                marginBottom: 3,
              }}
            >
              {`#${data?.customerCode}`}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Divisions',
      Header: () => tableHeader('Divisions'),
      accessor: (data: CfaCustomerData) => {
        let maxLimit = 2;
        if (data?.id === selectDivisionId) {
          maxLimit = data?.divisions ? data?.divisions?.length : 2;
        }
        return (
          <>
            {data?.id === selectDivisionId && (
              <View
                style={[
                  styles.detailsContainer,
                  {
                    // height:
                    //   maxLimit % 2 === 0 ? maxLimit * 20 : maxLimit * 20 + 20,
                    height: '100%',
                  },
                ]}
              />
            )}
            <View
              style={{
                width: '8vw',
                flexDirection: 'row',
                // alignItems: 'flex-start',
              }}
            >
              {data?.divisions && (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    width: 50,
                  }}
                >
                  <View style={[styles.container2]}>
                    <View
                      style={{
                        flexDirection: 'row',
                        height: 'auto',
                        flexWrap: 'wrap',
                        width: 180,
                      }}
                    >
                      {data?.divisions
                        .slice(0, maxLimit)
                        .map((item) => getTag(item.name, 11, 0))}
                    </View>
                    {data?.divisions.length > 2 && (
                      <TouchableOpacity
                        onPress={() => {
                          setSelectDivisionId(
                            selectDivisionId.length > 0 ? '' : data?.id
                          );
                          maxLimit = data?.divisions
                            ? data?.divisions?.length
                            : 2;
                        }}
                        style={styles.tagContainer2}
                      >
                        {selectDivisionId === data?.id ? (
                          <Icon
                            type={'antdesign'}
                            name={'caretup'}
                            size={16}
                            color={colors.manatee.color}
                            style={{
                              position: 'absolute',
                              right: 10,
                              // top: 5,
                              //left: 90,
                              bottom: 14,
                            }}
                          />
                        ) : (
                          <View
                            style={[
                              {
                                // borderColor: colors.manatee.color,
                                // borderStyle: 'solid',
                                // borderWidth: 1,
                                borderRadius: 4,
                                backgroundColor: '#DCE2E9',
                                padding: 2,
                              },
                            ]}
                          >
                            <Text
                              style={[
                                styles.extraValue,
                                {
                                  // color: theme.text.primary
                                  color: '#5D5E60',
                                },
                              ]}
                            >
                              {`+ ${data?.divisions.length - maxLimit}`}
                            </Text>
                          </View>
                        )}
                      </TouchableOpacity>
                    )}
                  </View>
                  <View></View>
                </View>
              )}
            </View>
          </>
        );
      },
    },
  ];
  return (
    <View style={{ flex: 1, maxHeight: '86%' }}>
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
              // paddingVertical: 8,
              paddingHorizontal: 10,
              marginVertical: 14,
              // justifyContent: 'space-between',
              alignItems: 'center',
              marginLeft: 15,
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
            rowBorder={false}
            navigation={() => {}}
            padding={5}
          />
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tagContainer: {
    // borderWidth: 0.5,
    borderRadius: 3,
    paddingHorizontal: 4,
    paddingVertical: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 2,
    marginVertical: 3,
    alignItems: 'center',
  },
  container2: {
    alignItems: 'center',
    flexDirection: 'row',
    width: 300,
  },
  tagText: {
    ...fontConfig.default.regular,
    fontSize: 12,
    // color: colors.white.color,
    lineHeight: 25,
  },
  extraValue: {
    // color: colors.white.color,
    fontSize: 13,
    padding: 3,
    ...fontConfig.default.regular,
  },
  tagContainer2: {
    minWidth: 25,
    // marginLeft: -7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsContainer: {
    position: 'absolute',
    borderColor: colors.manatee.color,
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 6,
    // height: 70,
    // paddingVertical: 15,
    top: 0,
    left: 0,
    width: '99%',
    // marginHorizontal: 15,
  },
});
export default CfaCustomerList;
