import {
  ChannelDetails,
  ChatActionType,
  PaymentList,
  dispatch,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  updateChatActionDrawer,
  useAppSelector,
  useGetCustomerPaymentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  PaymentStatusCode,
  SHARED_SVGS,
  SelectedTabEnum,
  StatusTag,
  ThemeContext,
  getPaymentStatusName,
  globalStyles,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect } from 'react';
import { formatTime } from '../thread-orders/thread-orders';
import { TailSpin } from 'react-loader-spinner';
import { EmptyView } from '@zonofi/seller-design-system';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import { getFormattedAmount } from '@zonofi/common';

interface ThreadPaymentProps {
  goBack: () => void;
}

export const getPaymentStatus = (status: string, theme: any) => {
  switch (status) {
    case PaymentStatusCode.CREATED:
      return (
        <StatusTag
          mainText={'Created'}
          background={theme.orderStatusTags.submitted.backgroundColor}
          color={theme.orderStatusTags.submitted.text}
        />
      );

    case PaymentStatusCode.SENT:
      return (
        <StatusTag
          mainText={'SENT'}
          background={theme.orderStatusTags.submitted.backgroundColor}
          color={theme.orderStatusTags.submitted.text}
        />
      );
    case PaymentStatusCode.Cancelled:
      return (
        <StatusTag
          mainText={'CANCELLED'}
          background={theme.orderStatusTags.cancelled.backgroundColor}
          color={theme.orderStatusTags.cancelled.text}
        />
      );

    case PaymentStatusCode.Settlment_Initiated:
      return (
        <StatusTag
          mainText={'Settlment Initiated'}
          background={theme.orderStatusTags.waiting.backgroundColor}
          color={theme.orderStatusTags.waiting.text}
        />
      );
    case PaymentStatusCode.PAID:
    case PaymentStatusCode.Settled:
    case PaymentStatusCode.CONFIRMED:
      return (
        <StatusTag
          mainText={getPaymentStatusName(status)}
          background={theme.orderStatusTags.submitted.backgroundColor}
          color={theme.orderStatusTags.submitted.text}
        />
      );

    case PaymentStatusCode.FAILED:
      return (
        <StatusTag
          mainText={'FAILED'}
          background={theme.orderStatusTags.waiting.backgroundColor}
          color={theme.orderStatusTags.waiting.text}
        />
      );
    default:
      return null;
  }
};

export const ThreadPayments: React.FC<ThreadPaymentProps> = ({
  goBack,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchPayments, paymentsResponse] = useGetCustomerPaymentsMutation();
  const [paymentData, setPaymentData] = React.useState<any>();
  const channel = useAppSelector(getCurrentChannel);
  useEffect(() => {
    const requestObject = {
      startDate: moment(new Date(moment().subtract(365, 'days').format()))
        .format()
        .toString(),
      endDate: moment(new Date(moment().format())).format().toString(),
      pageNo: 1,
      pageSize: 100,
      sellerWorkspaceId: selectedPrincipal.sellerId,
      inviteId: channel?.customerId,
      includeSettlement: true,
    };
    fetchPayments(requestObject);
  }, [channel]);

  useEffect(() => {
    if (paymentsResponse?.data?.payments) {
      const data_ = paymentsResponse?.data?.payments;
      const data = [...data_]
        ?.sort(
          (a, b) =>
            new Date(b?.paymentDate).getTime() -
              new Date(a?.paymentDate).getTime() ||
            parseInt(b?.paymentDate.slice(-3)) -
              parseInt(a?.paymentDate.slice(-3))
        )
        .map((c) => ({
          ...c,
          date: moment(new Date(c?.paymentDate))
            .format('Do MMM, YYYY')
            ?.toUpperCase(),
          time: formatTime(c?.paymentDate),
        }));

      const groupedPaymentData = data.reduce((acc: any, current) => {
        const date = current?.date;
        if (!acc[date]) {
          acc[date] = [];
        }
        acc[date].push(current);
        return acc;
      }, {});
      setPaymentData(groupedPaymentData);
    }
  }, [paymentsResponse]);

  return (
    <div style={globalStyles.flexColumn}>
      <div className="pn-header">
        <div className="pn-header__left">
          <div
            onClick={() => {
              goBack();
            }}
            style={{ cursor: 'pointer' }}
          >
            <img
              src={SHARED_SVGS.ArrowLeft}
              alt=""
              style={{ marginLeft: 16, marginRight: 16, marginTop: 6 }}
            />
          </div>

          <div className="pn-header__left__text comms-font-size-regular">
            Payments
          </div>
        </div>
      </div>

      <div className="thread-orders-items-list-container">
        {paymentsResponse?.isLoading ? (
          <div
            style={{
              ...globalStyles.flexRowAlCenterJcCenter,
              height: '85vh',
              width: '100%',
              ...globalStyles.displayFlex,
            }}
          >
            <TailSpin
              height={40}
              width={40}
              color={'#6ABE4D'}
              strokeWidth={2.6}
              // ariaLabel="loading"
            />
          </div>
        ) : paymentsResponse?.data?.payments?.length === 0 ? (
          <div style={{ height: '95vh', ...globalStyles.displayFlex }}>
            <EmptyView
              image={SVGS.NoProducts}
              header={'Sorry, we couldn’t find any Payments'}
              subHeader={''}
            />
          </div>
        ) : (
          !_.isUndefined(paymentData) &&
          Object.keys(paymentData)?.map((x) => (
            <div
              style={{ ...globalStyles.flexRow, ...globalStyles.flexColumn }}
            >
              <ul className="thread-orders-items-ul">
                <p
                  style={theme.fontConfig.semiBold}
                  className="comms-font-size-semi-bold thread-order-time-stamp-text thread-orders-items-font"
                >
                  {x ?? ''}
                </p>
                {paymentData?.[x]?.map((payment: PaymentList) => (
                  <li
                    className="thread-orders-items-ul-item"
                    onClick={() => {
                      // dispatch(
                      //   updateChatActionDrawer({
                      //     open: true,
                      //     type: ChatActionType.VIEW_ORDER,
                      //     entityId: payment?.id,
                      //     customerId: payment?.inviteId,
                      //     onClicNavigation: () => {
                      //       dispatch(
                      //         updateChatActionDrawer({
                      //           open: false,
                      //           type: ChatActionType.DETAILS,
                      //           subType: SelectedTabEnum.PAYMENTS,
                      //           tab: 1,
                      //           suggestions: [],
                      //           entityId: '',
                      //           customerId: '',
                      //           timetoken: '',
                      //         })
                      //       );
                      //     },
                      //   })
                      // );
                    }}
                  >
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexRowAlCenterJcCenter,
                      }}
                    >
                      <img
                        src={SHARED_SVGS.OrderIcon}
                        alt=""
                        style={{ height: 24, width: 24, ...globalStyles.mR8 }}
                      />
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexColumn,
                        }}
                      >
                        <div
                          className="comms-font-size-semi-bold thread-orders-items-font"
                          style={{
                            ...theme.fontConfig.semiBold,
                            color: '#676769',
                          }}
                        >{`Payment ID: ${
                          payment?.paymentRefCode ?? '<Not Available>'
                        }`}</div>
                        <div
                          className="comms-font-size-semi-regular thread-orders-items-font"
                          style={{
                            ...theme.fontConfig.regular,
                            color: '#676769',
                          }}
                        >{`${moment(payment?.paymentDate).format('Do MMM')} • 	
                      Type Of Payment: ${payment?.paymentType}`}</div>
                      </div>
                    </div>
                    <div
                      style={{
                        ...globalStyles.displayFlex,
                        ...globalStyles.flexColumnAlFlexEnd,
                      }}
                    >
                      <div
                        className="comms-font-size-semi-bold thread-orders-items-font"
                        style={{
                          ...theme.fontConfig.semiBold,
                          color: '#676769',
                        }}
                      >
                        {getFormattedAmount(Number(payment?.amountPaid))}
                      </div>

                      {getPaymentStatus(payment?.status, theme)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
