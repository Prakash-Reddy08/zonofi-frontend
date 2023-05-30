import moment from 'moment-timezone';
import React, { useContext, useMemo } from 'react';
import { Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';
import { useNavigation } from '@react-navigation/native';
import { PaymentSettleMentStatusEnum } from '../../Payments';
import ReactTable from '../../ReactTable';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../Assets';
import { ThemeContext } from '@zonofi/shared';

const SettlementTable = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigation = useNavigation();
  const getPaymentStatusByEnumValue = (enumValue) => {
    let keys = Object.keys(PaymentSettleMentStatusEnum).filter(
      (x) => PaymentSettleMentStatusEnum[x] === enumValue
    );
    return keys.length > 0
      ? keys[0]
          ?.split('_')
          .map((x) => {
            return `${x.charAt(0).toUpperCase()}${x.slice(1).toLowerCase()}`;
          })

          .join(' ')
      : null;
  };
  const toTitleCase = (text: string) => {
    const formattedText = text
      .split(' ')
      .map(
        (x) =>
          x.charAt(0).toLocaleUpperCase() + x.substring(1).toLocaleLowerCase()
      )
      .join(' ');
    return formattedText;
  };

  const getPaymentsStatusAsset = (type: string) => {
    switch (type) {
      case PaymentSettleMentStatusEnum.SETTLED_TO_SELLER:
        return (
          <Text>
            <Icon
              type="antdesign"
              name="checkcircle"
              size={13}
              color="#008631"
            />
          </Text>
        );
      case PaymentSettleMentStatusEnum.SETTLED_TO_SELLER_FAILED:
        return <img src={SVGS.CancelledIcon} />;
      case PaymentSettleMentStatusEnum.PENDING:
        return <img src={SVGS.OverDue} />;
      case PaymentSettleMentStatusEnum.PENDING_FAILED:
        return <img src={SVGS.CancelledIcon} />;
      case PaymentSettleMentStatusEnum.SETTLED_TO_PAYOUT:
        return <img src={SVGS.SuccessTick} />;
      case PaymentSettleMentStatusEnum.SETTLED_TO_PAYOUT_FAILED:
        return <img src={SVGS.CancelledIcon} />;
      case PaymentSettleMentStatusEnum.SETTLED_TO_SELLER_INITIATED:
        return <img src={SVGS.Unpaid} />;
      default:
        return null;
    }
  };
  const columns = useMemo(
    () => [
      {
        id: 'date',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'center',
                color: '#9295A5',
                fontSize: 12,
                width: 90,
                height: 14,
                marginLeft: 15,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Settlement Date
            </div>
          );
        },
        accessor: (data: { settlementDate: any }) => {
          let settlementDate = data?.settlementDate
            ? moment(data?.settlementDate).format('Do MMM, YYYY, hh:mm A')
            : '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '100%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                marginLeft: 15,
                fontFamily: 'Fira Sans',
                paddingLeft: '1%',
                height: 44,
                color: theme.text.primary,
              }}
            >
              {settlementDate}
            </div>
          );
        },
      },
      {
        id: 'settledamount',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-end',
                textAlign: 'left',
                marginLeft: 10,
                width: 120,
                color: '#9295A5',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Settled Amount
            </div>
          );
        },
        accessor: (data: { settlementAmount: any }) => {
          let settlementAmount = data?.settlementAmount
            ? `₹ ${data?.settlementAmount}`
            : '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '120px',
                display: 'flex',
                justifyContent: 'flex-end',
                marginLeft: 10,
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                color: theme.text.primary,
              }}
            >
              {settlementAmount}
            </div>
          );
        },
      },
      {
        id: 'paymentid',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'center',
                color: '#9295A5',
                fontSize: 12,
                width: '60%',
                height: 14,
                font: 'normal normal normal 12px/15px Fira Sans',
                textAlign: 'start',
              }}
            >
              Payment Id
            </div>
          );
        },
        accessor: (data) => {
          let paymentRefCode = data.payments
            ? data?.payments[0]?.paymentRefCode ?? '-'
            : '-';

          return (
            <span
              style={{
                alignItems: 'center',
                width: '60%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                marginLeft: '4%',
                fontFamily: 'Fira Sans',
                color: theme.text.primary,
              }}
              onClick={() => navigateDetailPage(data?.id, data?.inviteId)}
            >
              <Text
                style={{
                  borderBottomWidth: 0.3,
                  borderBottomColor: 'white',
                  color: '#9295A5',
                }}
              >
                {paymentRefCode}
              </Text>
            </span>
          );
        },
      },
      {
        id: 'customername',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                width: 100,
                color: '#9295A5',
                textAlign: 'start',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Customer Name
            </div>
          );
        },
        accessor: (data) => {
          let customerName = data?.payments
            ? data?.payments[0]?.customerName ?? '-'
            : '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '130px',
                display: 'flex',
                // justifyContent: 'flex-end',
                marginLeft: '8%',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'start',
                color: theme.text.primary,
              }}
            >
              {toTitleCase(customerName)}
            </div>
          );
        },
      },
      {
        id: 'transactionamount',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-end',
                textAlign: 'left',
                marginLeft: 10,
                width: 120,
                color: '#9295A5',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Transaction Amount
            </div>
          );
        },
        accessor: (data) => {
          let amountPaid = data?.payments
            ? `₹ ${data?.payments[0]?.amountPaid ?? 0}`
            : '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '120px',
                display: 'flex',
                justifyContent: 'flex-end',
                marginLeft: '15%',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                color: theme.text.primary,
              }}
            >
              {amountPaid}
            </div>
          );
        },
      },
      {
        id: 'transferutr',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                // justifyContent: 'flex-end',

                marginLeft: 8,
                width: 100,
                color: '#9295A5',
                textAlign: 'start',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Transfer UTR
            </div>
          );
        },
        accessor: (data: { transferUtr: any }) => {
          let settlementUtr = data?.transferUtr ? `${data?.transferUtr}` : '-';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '130px',
                display: 'flex',
                // justifyContent: 'flex-end',
                marginLeft: '17%',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'start',
                color: theme.text.primary,
              }}
            >
              {settlementUtr}
            </div>
          );
        },
      },
      {
        id: ' status',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                // justifyContent: 'center',
                textAlign: 'right',
                marginLeft: 2,
                width: 100,
                color: '#9295A5',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Status
            </div>
          );
        },
        accessor: (data: { settlementStatus: any }) => {
          let statusVal = getPaymentStatusByEnumValue(data?.settlementStatus);
          let statusAsset = getPaymentsStatusAsset(data?.settlementStatus);
          console.log(statusVal, typeof statusVal, 'data?.settlementStatus');
          let status = statusVal ? statusVal : '-';
          if (status === 'Settled To Seller') status = 'Settled';
          return (
            <div
              style={{
                alignItems: 'center',
                width: '72%',
                display: 'flex',
                textAlign: 'right',
                flexDirection: 'row',
                fontSize: 14,

                fontFamily: 'Fira Sans',
                marginLeft: '17%',
              }}
            >
              {statusAsset}
              <Text
                style={{
                  marginLeft: 4,
                  fontSize: 14,
                  fontFamily: 'Fira Sans',
                  color: theme.text.primary,
                  textAlign: 'left',
                }}
              >{`${status}`}</Text>
            </div>
          );
        },
      },
    ],
    []
  );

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

  return (
    <View style={{ height: '83%' }}>
      <br />
      {props?.data?.length > 0 ? (
        <ReactTable
          columns={columns}
          padding={5}
          data={props.data ?? []}
          isloading={props?.isloading}
          isCustomer={false}
          navigation={() => {}}
        />
      ) : (
        <View
          style={{
            marginTop: '19%',
          }}
        >
          <Text
            style={{
              color: 'gray',
              fontSize: 18,
              textAlign: 'center',
            }}
          >
            No Settlement Data found
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({});

export default SettlementTable;
