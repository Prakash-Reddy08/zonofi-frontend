import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import _flatMap from 'lodash/flatMap';
import _compact from 'lodash/compact';
import { AnalyticsService } from '@zonofi/seller-utilities';
import { voucherType as VOUCHERTYPE } from '../../Ledger/voucherType';
import { statusType } from './ChequeBookDetails';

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

const Item = (props) => {
  const theme: any = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [itemId, setItemId] = useState('');
  const { fonts, fontSize } = theme;
  const {
    paymentInstrumentNumber,
    entryDate,
    amount,
    voucherTransactions = [],
    paymentStatus,
  } = props;

  const renderTransactionRow = (transactionData) => {
    const { voucherType, postingDate, docRef, debitAmount, creditAmount } =
      transactionData;
    const isDebit = debitAmount > creditAmount;
    const amount = isDebit ? debitAmount : creditAmount;
    const symbolStyle = isDebit ? styles.debitStyle : styles.creditStyle;
    const textStyle = isDebit ? styles.debitTextStyle : styles.creditTextStyle;
    const amountSuffix = isDebit ? 'Dr' : 'Cr';

    const particularArray = VOUCHERTYPE.filter((v) => v.type === voucherType);
    const particular = particularArray[0].name;
    const date = moment(postingDate).format('DD MMM, YY');
    const reference = docRef;
    return (
      <View style={styles.secondaryContentRow}>
        <Text style={[styles.secondaryContentRowCell, fonts.regular]}>
          {particular}
        </Text>
        <Text
          style={[
            styles.secondaryContentRowCell,
            fonts.regular,
            styles.margin10,
          ]}
        >
          {date}
        </Text>
        <Text
          style={[
            styles.secondaryContentRowCell,
            fonts.regular,
            styles.margin10,
          ]}
        >
          {reference}
        </Text>
        <View style={[styles.margin15, { flexDirection: 'row', flex: 1 }]}>
          <Text style={[symbolStyle, fonts.regular]}>₹</Text>
          <Text style={[textStyle, fonts.regular]}>
            {amount.toString().replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
          </Text>
          <Text style={[symbolStyle, fonts.regular]}>{amountSuffix}</Text>
        </View>
      </View>
    );
  };

  // _flatMap extract all the clearingTransactions from voucherTransactions and merge into one
  // _compact removed the undefined fields, if any
  const clearingTransactions = _compact(
    _flatMap(voucherTransactions, (vt) => vt.clearingTransactions)
  );
  const isClearingTransactionPresent = !!clearingTransactions.length;

  const isVoucherTransactionPresent = !!voucherTransactions.length;

  const statusArray = statusType.filter((v) => v.type === paymentStatus);
  const status = statusArray[0].name;
  const statusStyle = getStatusStyle(paymentStatus);
  // let transactionDate = voucherTransactions.filter((vt) => {
  //   if (vt?.voucherType === 'PD') {
  //     return vt;
  //   }
  // });

  return (
    <View style={styles.wrapper}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          margin: 12,
        }}
      >
        <Text style={[fonts.regular, fontSize.p1, { color: '#a1a3b4' }]}>
          Cheque No. •{' '}
          <Text style={{ color: '#fff' }}>{paymentInstrumentNumber}</Text>
        </Text>
        <View
          style={[
            styles.statusView,
            { backgroundColor: statusStyle.backgroundColor },
          ]}
        >
          <Text
            style={[
              styles.status,
              fonts.semiBold,
              { color: statusStyle.color },
            ]}
          >
            {status}
          </Text>
        </View>
      </View>
      {voucherTransactions?.length ? (
        <View
          style={{
            width: '100%',
            backgroundColor: '#2c2d37',
            height: 1.5,
            alignSelf: 'center',
          }}
        />
      ) : null}
      {voucherTransactions.map((item, index) => {
        let iconName: any = `arrow-${
          item?.id === itemId ? 'up' : 'down'
        }-circle`;
        return (
          <View key={index}>
            <TouchableOpacity
              style={styles.row}
              activeOpacity={!isClearingTransactionPresent ? 1 : 0.5}
              onPress={() => {
                if (isClearingTransactionPresent) {
                  setIsOpen(!isOpen);
                  if (item?.id === itemId) {
                    setItemId('');
                  } else {
                    setItemId(item?.id);
                  }
                }
              }}
            >
              {/* <View>
          <Text
            style={[
              fonts.medium,
              fontSize.p10,
              {color: '#a1a3b3', textTransform: 'uppercase', letterSpacing: 1},
            ]}>
            Scroll date
          </Text>
          <Text style={[styles.rowCell, fonts.regular]}>
            {moment(entryDate).format('DD MMM, YY')}
          </Text>
        </View> */}
              <View style={{ flex: 0.4 }}>
                <Text
                  style={[
                    fonts.medium,
                    fontSize.p10,
                    {
                      color: '#a1a3b3',
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                    },
                  ]}
                >
                  Transaction date
                </Text>
                {isVoucherTransactionPresent ? (
                  <Text style={[styles.rowCell, fonts.regular]}>
                    {moment(item?.postingDate).format('DD MMM, YY')}
                  </Text>
                ) : (
                  <Text
                    style={[
                      styles.rowCell,
                      fonts.regular,
                      { textAlign: 'center' },
                    ]}
                  >
                    -
                  </Text>
                )}
              </View>
              <View style={[styles.margin15, { flex: 0.46 }]}>
                <Text
                  style={[
                    fonts.medium,
                    fontSize.p10,
                    {
                      color: '#a1a3b3',
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                    },
                  ]}
                >
                  Amount
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    // alignSelf: !amount ? 'center' : 'flex-start',
                  }}
                >
                  <Text
                    style={[
                      fonts.regular,
                      { color: '#fff', fontSize: 7, marginTop: 2 },
                    ]}
                  >
                    ₹
                  </Text>
                  <Text style={[styles.rowCell, fonts.regular]}>
                    {item?.creditAmount
                      ? item?.creditAmount
                          .toFixed(2)
                          .toString()
                          .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                      : 0}
                  </Text>
                </View>
              </View>
              <View style={[styles.lastCell, { flex: 0.14 }]}>
                {item?.clearingTransactions?.length ? (
                  <TouchableOpacity
                    style={styles.icon}
                    onPress={() => {
                      setIsOpen(!isOpen);
                      if (item?.id === itemId) {
                        setItemId('');
                      } else {
                        setItemId(item?.id);
                      }
                      AnalyticsService.logEvent({
                        category: 'ChequeBook',
                        action: 'cheque_card_expanded',
                      });
                    }}
                  >
                    <Icon
                      type="feather"
                      name={iconName}
                      size={24}
                      color="#4a4c57"
                    />
                  </TouchableOpacity>
                ) : null}
              </View>
            </TouchableOpacity>
            {item?.id === itemId && (
              <View>
                <View style={[styles.dividerLine]} />
                <View style={[styles.secondaryContentWrapper]}>
                  <View style={styles.secondaryContentHeader}>
                    <Text
                      style={[
                        styles.secondaryContentHeaderCell,
                        fonts.semiBold,
                      ]}
                    >
                      PARTICULAR{' '}
                    </Text>
                    <Text
                      style={[
                        styles.secondaryContentHeaderCell,
                        fonts.semiBold,
                        styles.margin10,
                      ]}
                    >
                      DATE{' '}
                    </Text>
                    <Text
                      style={[
                        styles.secondaryContentHeaderCell,
                        fonts.semiBold,
                        styles.margin10,
                      ]}
                    >
                      REFERENCE{' '}
                    </Text>
                    <Text
                      style={[
                        styles.secondaryContentHeaderCell,
                        fonts.semiBold,
                        styles.margin15,
                      ]}
                    >
                      AMOUNT{' '}
                    </Text>
                  </View>
                  {item?.clearingTransactions.map(renderTransactionRow)}
                </View>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = EStyleSheet.create({
  wrapper: {
    backgroundColor: '#21222b',
    borderRadius: 8,
    marginHorizontal: 15,
    marginTop: 15,
  },
  row: {
    flexDirection: 'row',
    marginVertical: '15rem',
    flex: 1,
    paddingLeft: '15rem',
    // justifyContent: 'space-around',
    // height: 44,
  },
  rowCell: {
    color: '#fff',
    fontSize: '14rem',
  },
  // lastCell: {
  //   flex: 1,
  //   flexDirection: 'row',
  //   justifyContent: 'space-between',
  // },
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
  icon: {
    marginTop: 'auto',
    marginBottom: 'auto',
  },
  dividerLine: {
    width: '100%',
    backgroundColor: '#2c2d37',
    height: 2,
  },
  secondaryContentWrapper: {
    marginHorizontal: 12,
  },
  secondaryContentHeader: {
    flexDirection: 'row',
    marginVertical: 12,
  },
  secondaryContentHeaderCell: {
    flex: 1,
    color: '#9295a5',
    fontSize: '10rem',
    letterSpacing: 1,
  },
  secondaryContentRow: {
    marginBottom: 12,
    flexDirection: 'row',
  },
  secondaryContentRowCell: {
    flex: 1,
    color: '#fff',
    fontSize: '12rem',
    // marginVertical: 12,
  },
  debitStyle: {
    color: '#e85b49',
    fontSize: '6rem',
    marginTop: 2,
  },
  debitTextStyle: {
    color: '#e85b49',
    fontSize: 12,
  },
  creditStyle: {
    color: '#1ec17f',
    fontSize: '6rem',
    marginTop: 2,
  },
  creditTextStyle: {
    color: '#1ec17f',
    fontSize: 12,
  },
  margin15: {
    marginLeft: '15rem',
  },
  margin10: {
    marginLeft: '10rem',
  },
  marginLeft15: {
    marginLeft: '-15rem',
  },
});

export default Item;
