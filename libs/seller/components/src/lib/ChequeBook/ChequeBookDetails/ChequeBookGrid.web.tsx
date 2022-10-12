import React, { useMemo } from 'react';
import { Text, View, Dimensions } from 'react-native';
import moment from 'moment';
import { useTheme } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import ChequeBookTable from './ChequeBookTable.web';
import _ from 'lodash';
import { ChequeReportDetails } from './interfaces';
import { statusType, voucherTypes } from './ChequeBookDetails.web';
import Icon from 'react-native-easy-icon';
import { AnalyticsService } from '@zonofi/seller-helpers';

const windowWidth = Dimensions.get('window').width;

const ChequeBookGrid = (props: any) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const { data, isFilterOpen } = props;

  const typedData: ChequeReportDetails[] = data;

  const chequeData = typedData.map((parentValue) => {
    if (parentValue.voucherTransactions) {
      return parentValue.voucherTransactions.map((childValue) => {
        return {
          chequeNumber: parentValue.paymentInstrumentNumber,
          chequePaymentDate: parentValue.entryDate,
          chequeAmount: childValue.debitAmount || childValue.creditAmount,
          transactionDate: parentValue.clearingDate,
          status: parentValue.paymentStatus,
          transactionNumber: childValue.docNumber,
          clearingTransactions: _.compact(childValue.clearingTransactions),
        };
      });
    } else {
      return {
        chequeNumber: parentValue.paymentInstrumentNumber,
        chequePaymentDate: parentValue.entryDate,
        chequeAmount: parentValue.amount,
        transactionDate: parentValue.clearingDate,
        status: parentValue.paymentStatus,
        clearingTransactions: _.compact(
          _.flatMap(
            parentValue.voucherTransactions,
            (vt) => vt.clearingTransactions
          )
        ),
      };
    }
  });

  const chequeFlatMapVoucherTransactions = _.compact(
    _.flatMap(chequeData, (trans) => trans)
  );

  const getAmount = (debitAmount: number, creditAmount: number) => {
    if (creditAmount) {
      return (
        <Text style={[fonts.regular, fontSize.p1, { color: '#1ebf7e' }]}>
          {`${creditAmount.toFixed(2).replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}`}
        </Text>
      );
    } else if (debitAmount) {
      return (
        <Text style={[fonts.regular, fontSize.p1, { color: '#E85B49' }]}>
          {`${debitAmount.toFixed(2).replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}`}
        </Text>
      );
    } else {
      return (
        <Text style={[fonts.regular, fontSize.p1, { color: '#1ebf7e' }]}>
          {0}
        </Text>
      );
    }
  };

  const getAmountColor = (debitAmount: number, creditAmount: number) => {
    if (creditAmount) {
      return '#1ec17f';
    } else if (debitAmount) {
      return '#E85B49';
    } else {
      return '#1ec17f';
    }
  };

  // const convertPxToVw = (px: number) => {
  //   if (px) {
  //     return (100 * px) / window.innerWidth;
  //   }
  // };

  const columns = useMemo(
    () => [
      {
        id: 'Cheque No',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '15vw',
                  // (7 * windowWidth) / 100,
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
                    paddingLeft: '0.8vw',
                  },
                ]}
              >
                Cheque No
              </Text>
            </View>
          );
        },
        accessor: (data: { chequeNumber: any }) => {
          return (
            <View
              style={{
                width: '15vw',
                // (7 * windowWidth) / 100,
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.white,
                    textAlign: 'left',
                    paddingLeft: '14px',
                  },
                ]}
              >
                {data?.chequeNumber}
              </Text>
            </View>
          );
        },
      },
      {
        id: 'Cheque Entry Date',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '16vw',
                  // (10 * windowWidth) / 100,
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
                    paddingLeft: '5px',
                  },
                ]}
              >
                Cheque Entry Date
              </Text>
            </View>
          );
        },
        accessor: (data: { chequePaymentDate: any }) => {
          return (
            <View
              style={{
                width: '15vw',
                marginLeft: '-3px',
                // (10 * windowWidth) / 100,
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.white,
                    textAlign: 'left',
                    paddingLeft: '0.6vw',
                  },
                ]}
              >
                {data.chequePaymentDate
                  ? moment(data.chequePaymentDate).format('DD MMMM, YYYY')
                  : ''}
              </Text>
            </View>
          );
        },
      },
      {
        id: 'Cheque Amount',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '16vw',
                  // (8 * windowWidth) / 100,
                  marginLeft: '-11px',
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
                Cheque Amount
              </Text>
            </View>
          );
        },
        accessor: (data: { chequeAmount: any }) => {
          return (
            <View
              style={{
                width: '15vw',
                // marginLeft: '-11px',
                // (8 * windowWidth) / 100,
              }}
            >
              {
                <View style={{ flexDirection: 'row' }}>
                  <Text
                    style={[fonts.regular, { color: '#1ec17f', fontSize: 10 }]}
                  >
                    ₹
                  </Text>
                  <Text
                    style={[fonts.regular, fontSize.p1, { color: '#1ebf7e' }]}
                  >
                    {data?.chequeAmount
                      ? data?.chequeAmount
                          .toFixed(2)
                          .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                      : 0}
                  </Text>
                </View>
              }
            </View>
          );
        },
      },
      {
        id: 'Transaction Date',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '14vw',
                  // (12 * windowWidth) / 100,
                  marginLeft: '-12px',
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
                    paddingLeft: '5px',
                  },
                ]}
              >
                Transaction Date
              </Text>
            </View>
          );
        },
        accessor: (data: { transactionDate: any }) => {
          return (
            <View
              style={{
                width: '15vw',
                // (12 * windowWidth) / 100,
                // alignItems: 'flex-start',
                // justifyContent: 'flex-start',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  { color: colors.white, textAlign: 'left' },
                ]}
              >
                {data.transactionDate
                  ? moment(data.transactionDate).format('DD MMMM, YYYY')
                  : ''}
              </Text>
            </View>
          );
        },
      },
      {
        id: 'Transaction Number',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '14vw',
                  marginLeft: '-2px',
                  // (7 * windowWidth) / 100,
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
                    paddingLeft: '0.8vw',
                  },
                ]}
              >
                Transaction Number
              </Text>
            </View>
          );
        },
        accessor: (data: { transactionNumber: any }) => {
          return (
            <View
              style={{
                width: '14.7vw',
                marginLeft: '-1.5vw',
                // (7 * windowWidth) / 100,
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.white,
                    textAlign: 'left',
                    paddingLeft: '14px',
                  },
                ]}
              >
                {data?.transactionNumber}
              </Text>
            </View>
          );
        },
      },
      {
        id: 'Status',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '6vw',
                  // (10 * windowWidth) / 100,
                  // marginLeft: '-25px',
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
                    paddingLeft: '1vw',
                  },
                ]}
              >
                Status
              </Text>
            </View>
          );
        },
        accessor: (data: { status: any }) => {
          let status = statusType.filter((v) => v.type === data?.status)[0];
          let statusStyle = getStatusStyle(data?.status);
          return (
            <View
              style={{
                width: '11vw',
                // (10 * windowWidth) / 100,
                alignItems: 'center',
                justifyContent: 'center',
                paddingRight: '8vw',
              }}
            >
              {status?.name && (
                <View
                  style={{
                    ...statusStyle,
                    paddingVertical: 6,
                    borderRadius: 4,
                    flexWrap: 'wrap',
                    paddingHorizontal: 6,
                  }}
                >
                  <Text
                    style={[
                      fontSize.p10,
                      fonts.semiBold,
                      {
                        color: statusStyle.color,
                        letterSpacing: 1,
                        textTransform: 'uppercase',
                        textAlign: 'center',
                      },
                    ]}
                  >
                    {status?.name}
                  </Text>
                </View>
              )}
            </View>
          );
        },
      },

      {
        // Make an expander cell
        Header: () => null, // No header
        id: 'expander', // It needs an ID
        Cell: ({ row }) => (
          // Use Cell to render an expander for each row.
          // We can use the getToggleRowExpandedProps prop-getter
          // to build the expander.

          //@ts-ignore
          <div
            {...row.getToggleRowExpandedProps()}
            onClick={() => {
              AnalyticsService.logEvent({
                category: 'ChequeBook',
                action: 'cheque_card_expanded',
              });
            }}
          >
            {row.original.chequeAmount &&
            row.original.clearingTransactions.length ? (
              row.isExpanded ? (
                <Icon
                  type="feather"
                  name={'arrow-down-circle'}
                  size={24}
                  color="#4a4c57"
                />
              ) : (
                <Icon
                  type="feather"
                  name={'arrow-right-circle'}
                  size={24}
                  color="#4a4c57"
                />
              )
            ) : null}
          </div>
        ),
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

  const subComponentColumns = useMemo(
    () => [
      {
        id: 'Reference Number',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '7vw',
                  // (7 * windowWidth) / 100,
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
                Reference No.
              </Text>
            </View>
          );
        },
        accessor: (data: { docRef: any }) => {
          return (
            <View
              style={{
                width: '14vw',
                // (8 * windowWidth) / 100,
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.white,
                    textAlign: 'left',
                    marginRight: 10,
                  },
                ]}
              >
                {data?.docRef}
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
                  width: '12vw',
                  // (12 * windowWidth) / 100,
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
                    // marginLeft: `-${convertPxToVw(37)}vw`,
                  },
                ]}
              >
                Doc Type
              </Text>
            </View>
          );
        },
        accessor: (data: { voucherType: any }) => {
          return (
            <View
              style={{
                width: '12vw',
                // (12 * windowWidth) / 100

                alignItems: 'flex-start',
                justifyContent: 'flex-start',
              }}
            >
              {data.voucherType && (
                <View
                  style={{
                    backgroundColor: '#383941',
                    paddingVertical: 6,
                    borderRadius: 4,
                    flexWrap: 'wrap',
                    paddingHorizontal: 6,
                    // marginLeft: `-${convertPxToVw(40)}vw`,
                  }}
                >
                  <Text
                    style={[
                      fontSize.p10,
                      fonts.semiBold,
                      {
                        color: '#fff',

                        letterSpacing: 1,
                        textTransform: 'uppercase',
                        textAlign: 'center',
                      },
                    ]}
                  >
                    {
                      voucherTypes.filter(
                        (value) => value.type === data.voucherType
                      )[0].name
                    }
                  </Text>
                </View>
              )}
            </View>
          );
        },
      },
      {
        id: 'Amount',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '8vw',
                  // (8 * windowWidth) / 100,
                  marginLeft: '-5px',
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
                    // marginLeft: `-${convertPxToVw(75)}vw`,
                  },
                ]}
              >
                Amount
              </Text>
            </View>
          );
        },
        accessor: (data: { debitAmount: any; creditAmount: any }) => {
          return (
            <View
              style={{
                width: '15vw',
                // (8 * windowWidth) / 100,
              }}
            >
              {
                <View
                  style={{
                    flexDirection: 'row',
                    // marginLeft: `-${convertPxToVw(78)}vw`,
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      {
                        color: getAmountColor(
                          data.debitAmount,
                          data.creditAmount
                        ),
                        fontSize: 10,
                      },
                    ]}
                  >
                    ₹
                  </Text>
                  {getAmount(data.debitAmount, data.creditAmount)}
                  {data.debitAmount ? (
                    <Text
                      style={[
                        fonts.regular,
                        { color: '#E85B49', fontSize: 10, marginTop: '-3px' },
                      ]}
                    >
                      Dr
                    </Text>
                  ) : (
                    <Text
                      style={[
                        fonts.regular,
                        { color: '#1ebf7e', fontSize: 10, marginTop: '-3px' },
                      ]}
                    >
                      Cr
                    </Text>
                  )}
                </View>
              }
            </View>
          );
        },
      },
      {
        id: 'Transaction Date',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '12vw',
                  // (12 * windowWidth) / 100,
                  marginLeft: '2px',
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

                    // marginLeft: `-${convertPxToVw(124)}vw`,
                  },
                ]}
              >
                Transaction Date
              </Text>
            </View>
          );
        },
        accessor: (data: { postingDate: any }) => {
          return (
            <View
              style={{
                width: '11vw',
                // (12 * windowWidth) / 100,
                marginLeft: '4px',
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  fontSize.p1,
                  {
                    color: colors.white,
                    textAlign: 'left',
                    // marginLeft: `-${convertPxToVw(114)}vw`,
                  },
                ]}
              >
                {data.postingDate
                  ? moment(data.postingDate).format('DD MMMM, YYYY')
                  : ''}
              </Text>
            </View>
          );
        },
      },
      {
        id: 'Narration',
        Header: () => {
          return (
            <View
              style={[
                styles.headerRows,
                {
                  width: '16vw',
                  // (23 * windowWidth) / 100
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
                    marginLeft: '-5px',
                    // marginLeft: `-${convertPxToVw(153)}px`,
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
                width: '16.8vw',
                // (20 * windowWidth) / 100,
              }}
            >
              <Text
                style={[
                  fonts.regular,
                  {
                    color: colors.white,
                    fontSize: 14,
                    textAlign: 'left',
                    // marginLeft: `-${convertPxToVw(156)}px`,
                  },
                ]}
              >
                {data?.narration ? data?.narration : ''}
              </Text>
            </View>
          );
        },
      },
      {
        // Make an expander cell
        Header: () => null, // No header
        id: 'expander', // It needs an ID
        Cell: ({ row }) => (
          // Use Cell to render an expander for each row.
          // We can use the getToggleRowExpandedProps prop-getter
          // to build the expander.

          //@ts-ignore
          <div {...row.getToggleRowExpandedProps()}>{null}</div>
        ),
      },
    ],
    [
      colors.white,
      fontSize.p0,
      fontSize.p1,
      fontSize.p10,
      fonts.regular,
      fonts.semiBold,
      getAmount,
    ]
  );

  return (
    <div style={{ flex: 1, backgroundColor: 'black' }}>
      <ChequeBookTable
        columns={columns}
        data={chequeFlatMapVoucherTransactions}
        subComponentColumns={subComponentColumns}
        isFilterOpen={isFilterOpen}
        initialState={{
          pageIndex: 0,
          pageSize: 20,
        }}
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
    paddingTop: 16,
    marginRight: -4,
  },
  rowStyle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusView: {
    borderColor: 'red',
    borderRadius: 4,
    width: 62,
  },
  status: {
    alignSelf: 'center',
    lineHeight: 22,
    fontSize: '10rem',
    letterSpacing: '1rem',
    textTransform: 'uppercase',
  },
});
const getStatusStyle = (paymentStatus) => {
  switch (paymentStatus) {
    case 'A':
      return { color: '#fff', backgroundColor: '#383941' };
    case 'B':
      return { color: '#00c17f', backgroundColor: '#1e3334' };
    case 'V':
      return { color: '#a1a3b4', backgroundColor: '#2e3039' };
    case 'BD':
      return { color: '#e85b49', backgroundColor: '#36282e' };
    default:
      return { color: '#fff', backgroundColor: '#383941' };
  }
};

export default ChequeBookGrid;
