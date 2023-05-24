import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import React, { useContext, useRef, useState } from 'react';
import {
  CfaCustomerData,
  RemoveRequest,
  useRemoveCustomerFromCfaAndDivisionMutation,
} from '@zonofi/seller-rtk-store';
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
  const backGrounds = [
    colors.colorVarient.varientA,
    colors.colorVarient.varientC,
    colors.colorVarient.varientD,
    colors.colorVarient.varientE,
    colors.colorVarient.varientF,
    colors.colorVarient.varientG,
    colors.colorVarient.varientH,
    colors.colorVarient.varientI,
    colors.colorVarient.varientJ,
    colors.colorVarient.varientK,
    colors.colorVarient.varientB,
  ];
  const getTag = (mainText: string, truncate: number, styleType: number) => {
    const bgColor = backGrounds[hash(mainText, backGrounds.length)];
    const width = styleType === 0 ? 80 : 'auto';
    c += 1;
    return (
      <View
        style={[
          { backgroundColor: bgColor, borderColor: bgColor },
          styles.tagContainer,
          { width },
        ]}
      >
        <Text style={styles.tagText}>{titleTruncate(mainText, truncate)}</Text>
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
    let marginLeft = headerText === 'Divisions' ? -106 : 0;
    if (headerText === 'Mobile Number') {
      marginLeft = -25;
    }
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
            ...fontConfig.default.regular,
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
      accessor: (data: CfaCustomerData) => {
        return (
          <div
            style={{ width: '13vw', flexDirection: 'column', zIndex: 9999999 }}
          >
            <div
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: theme.text.primary,
                width: '9vw',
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
                    height:
                      maxLimit % 2 === 0 ? maxLimit * 20 : maxLimit * 20 + 20,
                  },
                ]}
              />
            )}
            <View
              style={{
                width: '8vw',
                flexDirection: 'row',
                alignItems: 'flex-start',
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
                              left: 90,
                              bottom: 14,
                            }}
                          />
                        ) : (
                          <View
                            style={[
                              {
                                borderColor: colors.manatee.color,
                                borderStyle: 'solid',
                                borderWidth: 1,
                                borderRadius: 4,
                              },
                            ]}
                          >
                            <Text
                              style={[
                                styles.extraValue,
                                { color: theme.text.primary },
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
          padding={5}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tagContainer: {
    borderWidth: 0.5,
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
    color: colors.white.color,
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
    marginLeft: -7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsContainer: {
    position: 'absolute',
    borderColor: colors.manatee.color,
    borderWidth: 1,
    borderStyle: 'solid',
    borderRadius: 6,
    height: 70,
    paddingVertical: 15,
    left: 0,
    width: '96%',
    marginHorizontal: 15,
  },
});
export default CfaCustomerList;
