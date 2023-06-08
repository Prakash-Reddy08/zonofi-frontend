import React, { useContext } from 'react';
import { View, Text, Pressable, TouchableOpacity } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { SVGS } from '../../Assets';
import moment from 'moment-timezone';
import { ReceivedPaymentsSummary } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

interface RecordReceivingSummaryDetailsProps {
  summaryData: ReceivedPaymentsSummary;
  receivedDate: string;
  cashierName: string;
  resetEditedAmount: (val) => void;
}

const RecordReceivingSummaryDetails: React.FC<
  RecordReceivingSummaryDetailsProps
> = ({ summaryData, receivedDate, cashierName, resetEditedAmount }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const details = (title, value, showCopyIcon = false) => {
    return (
      <View style={styles.detailsView}>
        <Text
          style={[
            styles.titleStyle,
            {
              color: theme.details.subheader,
            },
          ]}
        >
          {title}
        </Text>
        {!showCopyIcon ? (
          <Text
            style={[
              styles.valueStyle,
              {
                color: theme.text.primary,
              },
            ]}
          >
            {value}
          </Text>
        ) : (
          <View style={styles.copyIconContainer}>
            <Text
              style={[
                styles.valueStyle,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              {value}
            </Text>
            <img
              onClick={() => {
                resetEditedAmount(title);
              }}
              src={SVGS.CopyLink}
              height={15}
              width={13}
              style={{ marginLeft: 5, cursor: 'pointer' }}
            />
          </View>
        )}
      </View>
    );
  };
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.header.primary,
        },
      ]}
    >
      <View style={styles.leftView}>
        <View style={styles.textView}>
          {details(
            'Receiving Date',
            moment(receivedDate, 'YYYY-MM-DD').format('Do MMMM YYYY')
          )}
          {details(
            'RECEIVING AMOUNT',
            `₹${summaryData?.totalAmountReceived ?? 0}`
          )}
          {details('CASHIER', cashierName ?? '-')}
        </View>
        <View style={styles.textView}>
          {details(
            'RECEIVING BY CASH',
            `₹${summaryData?.totalAmountByCash ?? 0}`,
            true
          )}
          {details(
            'RECEIVING BY CHEQUE',
            `₹${summaryData?.totalAmountByCheque ?? 0}`,
            true
          )}
          {details(
            'RECEIVING BY OTHERS',
            `₹${summaryData?.totalAmountByOthers ?? 0}`,
            true
          )}
        </View>
      </View>
      <View style={styles.rightView}>
        <Text
          style={[
            styles.rightViewTitle,
            {
              color: theme.details.header,
            },
          ]}
        >
          ₹{summaryData?.totalAmountReceived ?? 0}
        </Text>
        <View style={styles.rightViewValueContainer}>
          <Text style={styles.rightViewValue}>TOTAL RECEIVING AMOUNTS</Text>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.zonoPrimaryDark,
    borderRadius: 6,
    width: '100%',
    height: '100%',
    minHeight: '100px',
    padding: 20,
  },
  leftView: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
    height: '100%',
  },
  rightView: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '20%',
  },
  detailsView: {
    width: '25%',
  },
  textView: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  titleStyle: {
    fontSize: '12rem',
    lineHeight: '18rem',
    color: '#A1A3B3',
    fontFamily: 'Fira Sans',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  valueStyle: {
    fontSize: '14rem',
    lineHeight: '18rem',
    color: '#FFFFFF',
    fontFamily: 'Fira Sans',
  },
  rightViewTitle: {
    fontSize: '32rem',
    lineHeight: '38rem',
    color: '#E4E4E4',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
  },
  rightViewValueContainer: {
    // backgroundColor: '#2D2E38',
    borderRadius: 4,
    marginTop: 4,
    padding: 6,
  },
  rightViewValue: {
    fontSize: '12rem',
    lineHeight: '15rem',
    color: '#9295A5',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
    letterSpacing: 1.2,
  },
  copyIconContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default RecordReceivingSummaryDetails;
