import React, { useContext } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Colors } from '../colors';
import { STRINGS } from '../strings';
import { getInvoicePaymentStatusAsset } from '../helpers';

// removed seller store

// import { InvoicesEntity } from '@zonofi/seller-store';
import moment from 'moment-timezone';
import { getFitlerSelectionOptionQueryParamCode } from '../helpers/helpers';
import { PaymentInvoicesStatusParamCode } from '../types/enum';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../../Assets';
import { currencyFormat } from '@zonofi/seller-helpers';
import { ThemeContext } from '@zonofi/shared';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */
export const Columns = (handleCheckBoxSelection) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  let navigation = useNavigation();
  return [
    {
      id: 'createdDate',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.INVOICE_DATE}</Text>;
      },
      // InvoicesEntity
      accessor: (data) => {
        return (
          <View style={styles.flexAlignCenter}>
            <div
              onClick={(event) => {
                event.stopPropagation();
                handleCheckBoxSelection(data?.id);
              }}
            >
              <View style={styles.flextTenStart}>
                {data?.isSelected ? (
                  <img src={SVGS.CheckBoxGreenSVG} />
                ) : (
                  <img src={SVGS.CheckBox} />
                )}
              </View>
            </div>
            <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
              {moment(data.invoiceDate).format('Do MMM, YYYY')}
            </Text>
          </View>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'docNumber',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.INVOICE_NUMBER}</Text>;
      },
      //InvoicesEntity
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {data.docNumber}
          </Text>
        );
      },
      alignment: 'flex-end',
      filter: 'fuzzyText',
      disableSortBy: true,
    },
    {
      id: 'customerName',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.CUSTOMER_NAME}</Text>;
      },
      //InvoicesEntity
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {data.customerName.length > 0 ? data.customerName : '-'}
          </Text>
        );
      },
      filter: 'fuzzyText',
      disableSortBy: true,
      alignment: 'flex-start',
    },
    {
      id: 'dueDate',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.DUE_ON}</Text>;
      },
      // InvoicesEntity
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {data.dueDate ? moment(data.dueDate).format('Do MMM, YYYY') : ''}
          </Text>
        );
      },
      disableFilters: true,
      alignment: 'flex-start',
    },
    {
      id: 'invoiceAmount',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.AMOUNT}</Text>;
      },
      //InvoicesEntity
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {currencyFormat.format(data.invoiceAmount)}
          </Text>
        );
      },
      disableFilters: true,
      alignment: 'flex-end',
    },
    {
      id: 'paidAmount',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.AMOUNT_PAID}</Text>;
      },
      //InvoicesEntity
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {data?.paidAmount === 0
              ? '-'
              : `${currencyFormat.format(data?.paidAmount)}`}
          </Text>
        );
      },
      disableFilters: true,
      alignment: 'flex-end',
    },
    {
      id: 'Payment Id',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.PAYMENT_ID}</Text>;
      },
      //InvoicesEntity
      accessor: (data) => {
        return (
          <View
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {data.payments?.length > 0 ? (
              data.payments.slice(0, 1).map((p) => {
                return (
                  <Pressable
                    onPress={() => {
                      //@ts-ignore
                      navigation.navigate('payments', {
                        screen: 'details',
                        params: { id: p.id, inviteId: data.inviteId },
                      });
                    }}
                  >
                    <Text
                      style={[
                        [styles.textAccessor, { color: theme.text.primary }],
                        { textDecorationLine: 'underline' },
                      ]}
                    >
                      {p.paymentRefCode?.length > 12
                        ? `${p.paymentRefCode.substring(0, 12)}...`
                        : p.paymentRefCode}
                    </Text>
                  </Pressable>
                );
              })
            ) : (
              <Text
                style={[styles.textAccessor, { color: theme.text.primary }]}
              >
                -
              </Text>
            )}
          </View>
        );
      },
      disableFilters: true,
      alignment: 'flex-start',
    },
    {
      id: 'status',
      Header: () => {
        return <Text style={styles.thead}>{STRINGS.STATUS}</Text>;
      },
      //InvoicesEntity
      accessor: (data) => {
        let isOverDue =
          (data.invoiceStatus === PaymentInvoicesStatusParamCode.Pending ||
            data.invoiceStatus ===
              PaymentInvoicesStatusParamCode.PartiallyPaid) &&
          moment().diff(data.dueDate, 'days') > 0;
        return (
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              width: '100%',
            }}
          >
            {getInvoicePaymentStatusAsset(
              getFitlerSelectionOptionQueryParamCode(
                isOverDue
                  ? PaymentInvoicesStatusParamCode.OverDue
                  : data.invoiceStatus,
                false
              )
            )}
            <Text
              style={[
                [styles.textAccessor, { color: theme.text.primary }],
                { marginLeft: 4 },
              ]}
            >
              {data?.invoiceStatus === 'PP' && isOverDue
                ? 'Partially Paid'
                : getFitlerSelectionOptionQueryParamCode(
                    isOverDue
                      ? PaymentInvoicesStatusParamCode.OverDue
                      : data?.invoiceStatus,
                    false
                  )}
            </Text>
          </View>
        );
      },
      disableFilters: true,
      disableSortBy: true,
      alignment: 'flex-start',
    },
    {
      id: 'search',
    },
  ];
};

const styles = EStyleSheet.create({
  thead: {
    fontSize: '12px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: Colors.zonoDarkGrey,
  },
  textAccessor: {
    fontSize: '14px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreVertBox: {
    width: 20,
    display: 'flex',
    alignItems: 'center',
  },
  flextTenStart: {
    width: '18px',
    display: 'flex',
    justifyContent: 'center',
    marginRight: 10,
  },
  flexAlignCenter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
