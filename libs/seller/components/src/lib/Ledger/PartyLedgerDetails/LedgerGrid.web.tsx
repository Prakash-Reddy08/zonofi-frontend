//@ts-nocheck
import React, { useMemo } from 'react';
import { Text, View, Dimensions } from 'react-native';
import LedgerTable from './LedgerTable.web';
import moment from 'moment';
//todo
import Icon from 'react-native-easy-icon';
import { useTheme } from 'react-native-paper';
import { voucherType } from '../voucherType';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';

const windoWidth = Dimensions.get('window').width;

const LedgerGrid = (props: any) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const {
    data,
    isFilterOpen,
    setIsShowTransaction,
    setClearingTransactionData,
    isShowTransaction,
    flatListRef,
  } = props;

  const columns = useMemo(
    () => [
      {
        id: 'Date',
        Header: () => {
          return (
            <View
              style={[styles.headerRows, { width: (12 * windoWidth) / 100 }]}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    textAlign: 'left',
                    paddingLeft: '6px',
                  },
                ]}
              >
                Date
              </Text>
            </View>
          );
        },
        accessor: (data: { postingDate: any; isDisabled: boolean }) => {
          return (
            <View style={{ width: (12 * windoWidth) / 100 }}>
              {!data.isDisabled && (
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    { color: colors.white, paddingLeft: '12px' },
                  ]}
                >
                  {moment(data.postingDate).format('DD MMMM, YYYY')}
                </Text>
              )}
            </View>
          );
        },
      },
      {
        id: 'Doc No.',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: (12 * windoWidth) / 100,
                  paddingLeft: '20px',
                },
              ]}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    textAlign: 'left',
                  },
                ]}
              >
                Doc No.
              </Text>
            </View>
          );
        },
        accessor: (data: { docNumber: any }) => {
          return (
            <View
              style={{
                width: (12 * windoWidth) / 100,
                paddingLeft: '20px',
              }}
            >
              <Text
                style={[fonts.regular, fontSize.p1, { color: colors.white }]}
              >
                {data?.docNumber}
              </Text>
            </View>
          );
        },
      },
      {
        id: 'Doc Type',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: (16 * windoWidth) / 100,
                },
              ]}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    textAlign: 'left',
                  },
                ]}
              >
                Doc Type
              </Text>
            </View>
          );
        },
        accessor: (data: { docNumber: any; voucherType: any }) => {
          return (
            <View
              style={{
                width: (15 * windoWidth) / 100,
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
              }}
            >
              <View
                style={{
                  backgroundColor: '#2f303a',
                  paddingVertical: 6,
                  borderRadius: 4,
                  flexWrap: 'wrap',
                  paddingHorizontal: 6,
                }}
              >
                {voucherType.map((voucher, index) => {
                  if (voucher.type === data.voucherType) {
                    return (
                      <Text
                        key={index}
                        style={[
                          fontSize.p10,
                          fonts.semiBold,
                          {
                            color: '#9295a5',
                            letterSpacing: 1,
                            textTransform: 'uppercase',
                            textAlign: 'center',
                          },
                        ]}
                      >
                        {voucher.name}
                      </Text>
                    );
                  }
                })}
              </View>
            </View>
          );
        },
      },
      {
        id: 'Narration',
        Header: () => {
          return (
            <View
              style={[styles.headerRows, { width: (29 * windoWidth) / 100 }]}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    textAlign: 'left',
                  },
                ]}
              >
                Narration
              </Text>
            </View>
          );
        },
        accessor: (data: { narration: any }) => {
          return (
            <View
              style={{
                width: (28 * windoWidth) / 100,
                paddingLeft: '10px',
              }}
            >
              <Text
                style={[fonts.regular, { color: colors.white, fontSize: 14 }]}
              >
                {data?.narration}
              </Text>
            </View>
          );
        },
      },
      {
        id: 'Credited',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: (10 * windoWidth) / 100,
                },
              ]}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    textAlign: 'left',
                  },
                ]}
              >
                Credited
              </Text>
            </View>
          );
        },
        accessor: (data: { creditAmount: any }) => {
          return (
            <View
              style={{
                width: (12 * windoWidth) / 100,
                alignItems: 'flex-start',
                justifyContent: 'center',
                marginLeft: '-5px',
              }}
            >
              {data?.creditAmount ? (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text
                    style={[fonts.regular, { color: '#1ec17f', fontSize: 10 }]}
                  >
                    ₹
                  </Text>
                  <Text
                    style={[fonts.regular, fontSize.p1, { color: '#1ebf7e' }]}
                  >
                    {data?.creditAmount
                      ? data?.creditAmount
                          .toFixed(2)
                          .toString()
                          .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                      : '0.00'}
                  </Text>
                </View>
              ) : (
                <View
                  style={{
                    backgroundColor: '#4a4c56',
                    width: 20,
                    height: 1,
                    marginStart: 22,
                  }}
                />
              )}
            </View>
          );
        },
      },
      {
        id: 'Debited',
        Header: () => {
          return (
            <View
              style={[styles.headerRows, { width: (10 * windoWidth) / 100 }]}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p0,
                  {
                    color: '#9295a5',
                    textAlign: 'left',
                  },
                ]}
              >
                Debited
              </Text>
            </View>
          );
        },
        accessor: (data: { debitAmount: any; clearingTransactions: any }) => {
          return (
            <View
              style={{
                width: (12 * windoWidth) / 100,
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}
            >
              {data?.debitAmount ? (
                <View style={{ flexDirection: 'row' }}>
                  <Text
                    style={[fonts.regular, { color: '#e85b49', fontSize: 10 }]}
                  >
                    ₹
                  </Text>
                  <Text
                    style={[
                      fonts.regular,
                      fontSize.p1,
                      { color: '#e85b49', fontSize: 14 },
                    ]}
                  >
                    {data?.debitAmount
                      ? data?.debitAmount
                          .toFixed(2)
                          .toString()
                          .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                      : '0.00'}
                  </Text>
                </View>
              ) : (
                <View
                  style={{
                    backgroundColor: '#4a4c56',
                    width: 20,
                    height: 1,
                    marginStart: 18,
                  }}
                />
              )}
              {data?.clearingTransactions?.length && (
                <View
                  style={{ position: 'absolute', right: 15, paddingTop: 2 }}
                >
                  <Icon
                    type="feather"
                    name="arrow-right-circle"
                    size={24}
                    color="#9295a5"
                  />
                </View>
              )}
            </View>
          );
        },
      },
    ],
    [
      colors.white,
      fontSize.p0,
      fontSize.p1,
      fontSize.p10,
      fonts.regular,
      fonts.semiBold,
    ]
  );

  return (
    <div style={{ flex: 1 }}>
      <LedgerTable
        columns={columns}
        data={data}
        isFilterOpen={isFilterOpen}
        setIsShowTransaction={setIsShowTransaction}
        setClearingTransactionData={setClearingTransactionData}
        initialState={{
          pageIndex: 0,
          pageSize: 20,
          //   sortBy: defaultSorted,
        }}
        isShowTransaction={isShowTransaction}
        flatListRef={flatListRef}
      />
    </div>
  );
};

const styles = EStyleSheet.create({
  imageStyle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRows: {
    height: 40,
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#292933',
    paddingBottom: 16,
    paddingTop: 16,
    marginRight: -15,
    // marginTop: 20,
  },
  rowStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default LedgerGrid;
