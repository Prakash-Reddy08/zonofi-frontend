import React, { useContext, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { DashboardColors } from '../../colors';
import moment from 'moment-timezone';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getMapOfPaymentsModeCode, PaymentType } from '../../helpers';
import { SVGS } from '../../../Assets';
import _ from 'lodash';
import {
  getFitlerSelectionOptionQueryParamCode,
  getInvoicePaymentStatusAsset,
  PaymentInvoicesStatusParamCode,
} from '../../../Invoices';
import { useNavigation } from '@react-navigation/native';
import {
  dispatch,
  getCustomerState,
  getWorkspaceId,
  updateInviteId,
  useAppSelector,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerListSearchQuery,
  useLazyGetCustomerPartyAccountQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

/**
 * @description Each Column has three items, an Id, Header & Accessor.
 * @information Header - For Column Header & Accessor renders the cells under that columns.
 * */

export const CollectionColumns = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCustomerPartyAccount] = useLazyGetCustomerPartyAccountQuery();
  const [getCustomerList] = useLazyGetCustomerListQuery();
  const customerState = useAppSelector(getCustomerState);

  const handleClickCustomer = async (inviteId) => {
    dispatch(updateInviteId(inviteId));
    await getCustomerList({
      workspaceId: workspaceId,
    });
    let ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      inviteId: inviteId,
      startDate: ledgerDate.startDate,
      endDate: ledgerDate.endDate,
    };
    await getCustomerPartyAccount(payloadObj);

    // @ts-ignore
    navigation.navigate('customers', {
      screen: 'profile',
    });
  };

  const navigateDetailPage = (id, inviteId) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'details',
      params: {
        id: id,
        inviteId: inviteId,
      },
    });
  };
  return [
    {
      id: 'customerCode',
      Header: () => {
        return <Text style={styles.thead}>Customer Code</Text>;
      },
      accessor: (data) => {
        return (
          <Pressable
            onPress={() => {
              handleClickCustomer(data.inviteId);
            }}
            style={[styles.textAccessor, { color: theme.text.primary }]}
          >
            {data?.customerCode ?? ''}
          </Pressable>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'customerName',
      Header: () => {
        return <Text style={styles.thead}>Customer Name</Text>;
      },
      accessor: (data) => {
        return (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '90%',
              marginLeft: '0.9%',
              justifyContent: 'left',
            }}
          >
            <div
              onClick={() => {
                handleClickCustomer(data.inviteId);
              }}
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'left',
              }}
            >
              <span style={{ borderBottom: '1px solid white' }}>
                {_.trim(data?.customerName) ?? '-'}
              </span>
            </div>
          </div>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'paymentDate',
      Header: () => {
        return <Text style={styles.thead}>Payment Date</Text>;
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {moment(data?.paymentDate).format('Do MMM, YYYY')}
          </Text>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'paymentId',
      Header: () => {
        return <Text style={styles.thead}>Payment ID</Text>;
      },
      accessor: (data) => {
        return (
          <Pressable
            onPress={() => navigateDetailPage(data.id, data.inviteId)}
            style={[styles.textAccessor, { color: theme.text.primary }]}
          >
            <span style={{ borderBottom: '1px solid white' }}>
              {data?.paymentRefCode ?? ''}
            </span>
          </Pressable>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'paymentType',
      Header: () => {
        return <Text style={styles.thead}>Payment Type</Text>;
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {PaymentType.find((p) => p.key === data.paymentType)?.value ?? ''}
          </Text>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'paymentMode',
      Header: () => {
        return <Text style={styles.thead}>Payment Mode</Text>;
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {getMapOfPaymentsModeCode(data?.paymentMode) ?? ''}
          </Text>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'paidAmount',
      Header: () => {
        return (
          <Text style={[styles.thead, { marginRight: 20 }]}>Paid Amount</Text>
        );
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { marginRight: 20 }]}>
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              <sup>₹</sup>
              {data?.amountPaid
                ? (+data?.amountPaid)
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                : '0.00'}
            </div>
          </Text>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'teamMemberName',
      Header: () => {
        return <Text style={styles.thead}>Team Member Name</Text>;
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {data?.teamMemberName ?? ''}
          </Text>
        );
      },
      alignment: 'flex-start',
    },
  ];
};

export const DueColumns = (setSort, sortBy) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCustomerPartyAccount] = useLazyGetCustomerPartyAccountQuery();
  const [getCustomerList] = useLazyGetCustomerListQuery();
  const customerState = useAppSelector(getCustomerState);

  const handleClickCustomer = async (inviteId) => {
    dispatch(updateInviteId(inviteId));
    await getCustomerList({
      workspaceId: workspaceId,
    });
    let ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      inviteId: inviteId,
      startDate: ledgerDate.startDate,
      endDate: ledgerDate.endDate,
    };
    await getCustomerPartyAccount(payloadObj);

    // @ts-ignore
    navigation.navigate('customers', {
      screen: 'profile',
    });
  };

  const [show, setShow] = useState({
    due: false,
    invoice: false,
  });
  const navigateDetailPage = (id, inviteId) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('invoices', {
      screen: 'details',
      params: {
        id: id,
        inviteId: inviteId,
      },
    });
  };

  const getSvgComponent = (flip) => {
    return flip ? (
      <img
        alt=""
        src={SVGS.SortByIcon}
        style={{
          transform: 'rotate(180deg)',
          marginLeft: '5px',
          marginTop: '2px',
        }}
      />
    ) : (
      <img
        alt=""
        src={SVGS.SortByIcon}
        style={{ marginLeft: '5px', marginTop: '2px' }}
      />
    );
  };

  return [
    {
      id: 'dueDate',
      Header: () => {
        return (
          <>
            <Text
              style={[
                styles.thead,
                {
                  marginLeft: 5,
                },
              ]}
            >
              Due Date
            </Text>
            <Pressable
              onPress={() => {
                setShow({ ...show, due: !show.due });
                setSort({
                  sortBy: 'dueDate',
                  sortDirection: !sortBy.sortDirection,
                });
              }}
            >
              {getSvgComponent(show.due)}
            </Pressable>
          </>
        );
      },
      accessor: (data) => {
        return (
          <View style={styles.flexAlignCenter}>
            <View style={styles.flextTenStart}>
              {data?.isSelected ? (
                <img src={SVGS.CheckBoxGreenSVG} />
              ) : (
                <img src={SVGS.CheckBox} />
              )}
            </View>
            <View style={styles.flextNinetyStart}>
              <Text
                style={[
                  styles.accessor,
                  { marginLeft: '1%', color: theme.text.primary },
                ]}
              >
                {moment(data?.dueDate).format('Do MMM, YYYY')}
              </Text>
            </View>
          </View>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'invoiceNumber',
      Header: () => {
        return <Text style={styles.thead}>Invoice Number</Text>;
      },
      accessor: (data) => {
        return (
          <Pressable
            onPress={() => navigateDetailPage(data.id, data.inviteId)}
            style={[styles.textAccessor, { color: theme.text.primary }]}
          >
            <span style={{ borderBottom: '1px solid white' }}>
              {data?.docNumber ?? ''}
            </span>
          </Pressable>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'invoiceDate',
      Header: () => {
        return (
          <>
            <Text style={styles.thead}>Invoice Date</Text>;
            <Pressable
              onPress={() => {
                setShow({ ...show, invoice: !show.invoice });
                setSort({
                  sortBy: 'invoiceDate',
                  sortDirection: !sortBy.sortDirection,
                });
              }}
            >
              {getSvgComponent(show.invoice)}
            </Pressable>
          </>
        );
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {moment(data?.invoiceDate).format('Do MMM, YYYY')}
          </Text>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'customerName',
      Header: () => {
        return <Text style={styles.thead}>Customer Name</Text>;
      },
      accessor: (data) => {
        return (
          <Pressable
            onPress={() => {
              handleClickCustomer(data.inviteId);
            }}
            style={[styles.textAccessor, { color: theme.text.primary }]}
          >
            <span style={{ borderBottom: '1px solid white' }}>
              {_.trim(data?.customerName) ?? ''}
            </span>
          </Pressable>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'invoiceAmount',
      Header: () => {
        return (
          <Text style={[styles.thead, { marginRight: 20 }]}>
            Invoice Amount
          </Text>
        );
      },
      accessor: (data) => {
        return (
          <Text
            style={[
              styles.textAccessor,
              {
                marginRight: 20,
              },
            ]}
          >
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: 'white',
                textAlign: 'center',
              }}
            >
              <sup>₹</sup>
              {data?.invoiceAmount
                ? (+data?.invoiceAmount)
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                : '0.00'}
            </div>
          </Text>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'amountPaid',
      Header: () => {
        return (
          <Text style={[styles.thead, { marginRight: 20 }]}>Paid Amount</Text>
        );
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { marginRight: 20 }]}>
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: 'white',
                textAlign: 'center',
              }}
            >
              <sup>₹</sup>
              {data?.paidAmount
                ? (+data?.paidAmount)
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                : '0.00'}
            </div>
          </Text>
        );
      },
      alignment: 'flex-end',
    },
    {
      id: 'status',
      Header: () => {
        return <Text style={styles.thead}>Status</Text>;
      },
      accessor: (data) => {
        let isOverDue =
          (data?.invoiceStatus === PaymentInvoicesStatusParamCode.Pending ||
            data?.invoiceStatus ===
              PaymentInvoicesStatusParamCode.PartiallyPaid) &&
          moment().diff(data?.dueDate, 'days') > 0;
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
                  : data?.invoiceStatus,
                false
              )
            )}
            <Text style={[styles.textAccessor, { marginLeft: 4 }]}>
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
      alignment: 'flex-start',
    },
  ];
};
export const DepositedColumns = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigation = useNavigation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getCustomerPartyAccount] = useLazyGetCustomerPartyAccountQuery();
  const [getCustomerList] = useLazyGetCustomerListQuery();
  const customerState = useAppSelector(getCustomerState);

  const handleClickCustomer = async (inviteId) => {
    dispatch(updateInviteId(inviteId));
    await getCustomerList({
      workspaceId: workspaceId,
    });
    let ledgerDate = {
      startDate: customerState?.ledgerSearchFilterInputs.startDate,
      endDate: customerState?.ledgerSearchFilterInputs?.endDate,
    };
    const payloadObj = {
      sellerWorkspaceId: workspaceId,
      inviteId: inviteId,
      startDate: ledgerDate.startDate,
      endDate: ledgerDate.endDate,
    };
    await getCustomerPartyAccount(payloadObj);

    // @ts-ignore
    navigation.navigate('customers', {
      screen: 'profile',
    });
  };

  const navigateDetailPage = (id, inviteId) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'details',
      params: {
        id: id,
        inviteId: inviteId,
      },
    });
  };
  return [
    {
      id: 'paymentDate',
      Header: () => {
        return <Text style={styles.thead}>Payment Date</Text>;
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {moment(data?.paymentDate).format('Do MMM, YYYY')}
          </Text>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'chequeNumber',
      Header: () => {
        return <Text style={styles.thead}>Cheque No.</Text>;
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {data?.instrumentNumber?.length > 20
              ? `${data?.instrumentNumber?.substring(0, 20)}`
              : data?.instrumentNumber ?? ''}
          </Text>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'chequeDate',
      Header: () => {
        return <Text style={styles.thead}>Cheque Date</Text>;
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {moment(data?.instrumentDate).format('Do MMM, YYYY')}
          </Text>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'bankName',
      Header: () => {
        return <Text style={styles.thead}>Bank Name</Text>;
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { color: theme.text.primary }]}>
            {data?.bankName ?? ''}
          </Text>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'customerName',
      Header: () => {
        return <Text style={styles.thead}>Customer Name</Text>;
      },
      accessor: (data) => {
        return (
          <Pressable
            onPress={() => {
              handleClickCustomer(data.inviteId);
            }}
            style={[styles.textAccessor, { color: theme.text.primary }]}
          >
            <span style={{ borderBottom: '1px solid white' }}>
              {_.trim(data?.customerName) ?? ''}
            </span>
          </Pressable>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'paymentId',
      Header: () => {
        return <Text style={styles.thead}>Payment ID</Text>;
      },
      accessor: (data) => {
        return (
          <Pressable
            onPress={() => navigateDetailPage(data.id, data.inviteId)}
            style={[styles.textAccessor, { color: theme.text.primary }]}
          >
            <span style={{ borderBottom: '1px solid white' }}>
              {data?.paymentRefCode ?? ''}
            </span>
          </Pressable>
        );
      },
      alignment: 'flex-start',
    },
    {
      id: 'amount',
      Header: () => {
        return <Text style={[styles.thead, { marginRight: 20 }]}>Amount</Text>;
      },
      accessor: (data) => {
        return (
          <Text style={[styles.textAccessor, { marginRight: 20 }]}>
            <div
              style={{
                fontFamily: 'Fira Sans',
                fontSize: 14,
                fontWeight: 500,
                color: 'white',
                textAlign: 'center',
              }}
            >
              <sup>₹</sup>
              {data?.amountPaid
                ? (+data?.amountPaid)
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
                : '0.00'}
            </div>
          </Text>
        );
      },
      alignment: 'flex-end',
    },
  ];
};
const styles = EStyleSheet.create({
  thead: {
    fontSize: '12px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: DashboardColors.zonoDarkGrey,
  },
  textAccessor: {
    fontSize: '14px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: DashboardColors.zonoWhite,
  },
  flextTenStart: {
    width: '18px',
    display: 'flex',
    justifyContent: 'center',
    marginRight: 10,
  },
  flextNinetyStart: {
    width: '90%',
    display: 'flex',
    justifyContent: 'center',
  },
  accessor: {
    fontSize: '14px',
    fontFamily: 'Fira Sans',
    justifyContent: 'center',
    alignItems: 'center',
    color: DashboardColors.zonoWhite,
  },
  flexAlignCenter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
