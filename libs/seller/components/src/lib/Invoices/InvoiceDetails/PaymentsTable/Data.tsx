import React from 'react';
import { Colors } from '../../colors';
import moment from 'moment-timezone';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Pressable, Text, View } from 'react-native';
import { UPIIcon } from '../../../Icons';
import { PaymentType } from '../../types/constants';
import { getMapOfPaymentsModeCode } from '../../../Payments/helpers';
import { PaymentModeCode } from '../../../Payments/types/enums';
import { useNavigation } from '@react-navigation/native';
import { Theme, currencyFormat } from '@zonofi/shared';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = (inviteId?: string, theme?: Theme) => [
  {
    id: 'paidDate',
    Header: () => {
      return <Text style={styles.header}>{'Paid Date'}</Text>;
    },
    accessor: (data: any) => {
      return (
        <View style={styles.flexAlignCenter}>
          <Text
            style={[
              styles.accessor,
              {
                color: theme.text.primary,
              },
            ]}
          >
            {moment(data.paymenDate).format('Do MMM, YYYY')}
          </Text>
        </View>
      );
    },
  },
  {
    id: 'Payment ID',
    Header: () => {
      return <Text style={styles.header}>{'Payment ID'}</Text>;
    },
    accessor: (data: { paymentRefCode: string; id: string }) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      let navigation = useNavigation();
      return (
        <Pressable
          onPress={() => {
            //@ts-ignore
            navigation.navigate('payments', {
              screen: 'details',
              params: {
                id: data.id,
                inviteId: inviteId,
              },
            });
          }}
        >
          <Text
            style={[
              styles.accessor,
              {
                color: theme.text.primary,
                textDecorationLine: 'underline',
              },
            ]}
          >
            {data.paymentRefCode}
          </Text>
        </Pressable>
      );
    },
  },
  {
    id: 'paymentDetails',
    Header: () => {
      return <Text style={styles.header}>{'Payment Details'}</Text>;
    },
    accessor: (data: any) => {
      return (
        <View style={styles.paymentDetailsMainView}>
          <UPIIcon />
          <View style={styles.paymentDetailsMainViewDetail}>
            <Text
              style={[
                styles.accessor,
                {
                  color: theme.text.primary,
                },
              ]}
            >
              {PaymentType.find((pt) => pt.key === data.paymentType)?.value} -{' '}
              {getMapOfPaymentsModeCode(data.paymentMode)}
            </Text>
            {getMoreDetails(data)?.length > 0 && (
              <Text
                style={[
                  styles.accessor,
                  {
                    color: theme.text.primary,
                  },
                ]}
              >
                {getMoreDetails(data)}
              </Text>
            )}
          </View>
        </View>
      );
    },
  },
  {
    id: 'amountPaid',
    Header: () => {
      return <Text style={styles.header}>{'Amount Paid'}</Text>;
    },
    accessor: (data: any) => {
      return (
        <Text
          style={[
            styles.accessor,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {currencyFormat.format(data?.amountPaid ?? 0)}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
  {
    id: 'amountCleared',
    Header: () => {
      return <Text style={styles.header}>{'Amount Cleared'}</Text>;
    },
    accessor: (data: any) => {
      return (
        <Text
          style={[
            styles.accessor,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {currencyFormat.format(data?.amountCleared ?? 0)}
        </Text>
      );
    },
    alignment: 'flex-end',
  },
];

const styles = EStyleSheet.create({
  flexAlignCenter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    display: 'flex',
    fontSize: '12px',
    fontFamily: 'Fira Sans',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    color: Colors.zonoDarkGrey,
  },
  accessor: {
    fontSize: '14px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
  },
  paymentDetailsMainView: {
    flexDirection: 'row',
  },
  paymentDetailsMainViewDetail: {
    marginLeft: '4%',
  },
});

const getMoreDetails = (data: any) => {
  switch (data.paymentMode) {
    case PaymentModeCode.NetBanking:
      return data.bankCode ? `(${data.bankCode}), ${data.bankName}` : '';
    case PaymentModeCode.UPI:
      return data.upiId ? `(${data.upiId})` : '';
    case PaymentModeCode.Wallet:
      return data.upiId ? `(${data.upiId}), ${data.channel}` : '';
    case PaymentModeCode.Card:
      return data.cardNumber ? `(${data.cardNumber}), ${data.cardNetwork}` : '';
    case PaymentModeCode.OfflineCheque:
      return data.instrumentNumber
        ? `(${data.instrumentNumber}), ${data.bankName}`
        : '';
    case PaymentModeCode.offlineDD:
      return data.bankCode ? `(${data.instrumentNumber})` : '';
    case PaymentModeCode.creditCard:
      return data.cardNumber ? `(${data.cardNumber}), ${data.cardNetwork}` : '';
    default:
      return '';
  }
};
