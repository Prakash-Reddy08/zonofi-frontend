import {
  PaymentList,
  dispatch,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  updateChatActionDrawer,
  useAppSelector,
  useGetCustomerPaymentsMutation,
  PrincipalWorkspaceDetails,
  ChannelDetails,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  SelectedTabEnum,
  ThemeContext,
  globalStyles,
  Theme,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect } from 'react';
import { formatTime } from '../thread-orders/thread-orders';
import { TailSpin } from 'react-loader-spinner';
import { EmptyView } from '@zonofi/seller-design-system';
import _ from 'lodash';
import { ChatActionType, getFormattedAmount } from '@zonofi/common';
import { PaymentStatusTags } from '@zonofi/commerce-common';
import Icon from 'react-native-easy-icon';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface ThreadPaymentProps {
  goBack: () => void;
}

export const getPaymentListPyload = (
  selectedPrincipal: PrincipalWorkspaceDetails,
  channel: ChannelDetails
) => {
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
  return requestObject;
};

export const getThreadPaymentItem = (
  payment: PaymentList,
  theme: Theme,
  width: string,
  tab: number,
  showHr: boolean,
  height: number,
  subType: SelectedTabEnum,
  showRight?: boolean
) => {
  return (
    <>
      <li
        className="thread-orders-items-ul-item"
        style={{ width, height }}
        onClick={() => {
          dispatch(
            updateChatActionDrawer({
              open: true,
              type: ChatActionType.REVIEW_AND_ACCEPT_PAYMENT,
              entityId: payment?.id,
              customerId: payment?.inviteId,
              onClickNavigation: () => {
                dispatch(
                  updateChatActionDrawer({
                    open: false,
                    type: ChatActionType.DETAILS,
                    subType: subType,
                    tab,
                    suggestions: [],
                    entityId: '',
                    customerId: '',
                    timetoken: '',
                  })
                );
              },
            })
          );
        }}
      >
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcCenter,
          }}
        >
          <img
            src={COMMS_SVGS.ChatAvatarPaymentIcon}
            alt=""
            style={{ height: 36, width: 36, ...globalStyles.mR8 }}
          />
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
            }}
          >
            <div
              className="comms-font-size-regular thread-orders-items-font colorHover"
              style={{
                ...theme.fontConfig.semiBold,
                fontWeight: 500,
                color: '#000',
              }}
            >{`Payment ID: ${
              payment?.paymentRefCode ?? '<Not Available>'
            }`}</div>
            <div
              className="comms-font-size-semi-regular thread-orders-items-font"
              style={{
                ...theme.fontConfig.regular,
                color: '#595959',
              }}
            >{`${moment(payment?.paymentDate).format('Do MMM')} • 	
      Type Of Payment: ${payment?.paymentType}`}</div>
          </div>
        </div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumnAlFlexEnd,
            }}
          >
            <div
              className="comms-font-size-regular thread-orders-items-font"
              style={{
                ...theme.fontConfig.regular,
                color: '#262626',
              }}
            >
              {getFormattedAmount(Number(payment?.amountPaid), true)}
            </div>
            <PaymentStatusTags paymentStatus={payment?.status} fontSize={12} />
          </div>
          {showRight && (
            <div className="arrow right" style={{ ...globalStyles.mL10 }}>
              <Icon
                type="entypo"
                name="chevron-thin-right"
                size={20}
                color={'#262626'}
              />
            </div>
          )}
        </div>
      </li>
      {/* {showHr && (
        <div className={showRight ? 'hr-line' : 'thread-order-hr-line'} />
      )} */}
    </>
  );
};

export const ThreadPayments: React.FC<ThreadPaymentProps> = ({ goBack }) => {
  const { theme } = React.useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchPayments, paymentsResponse] = useGetCustomerPaymentsMutation();
  const [paymentData, setPaymentData] = React.useState<any>();
  const channel = useAppSelector(getCurrentChannel);
  useEffect(() => {
    if (channel?.customerId) {
      fetchPayments(getPaymentListPyload(selectedPrincipal, channel));
    }
  }, [channel?.customerId]);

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
              style={{ marginLeft: 6, marginRight: 10, marginTop: 6 }}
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
              image={COMMS_SVGS.EmptyTable}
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
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontWeight: 500,
                    color: '#595959',
                  }}
                  className="comms-font-size-regular thread-order-time-stamp-text thread-orders-items-font"
                >
                  {x ?? ''}
                </p>
                {paymentData?.[x]?.map(
                  (payment: PaymentList, index: number) => {
                    const isShowhr =
                      paymentData?.[x]?.length - 1 === index ? false : true;
                    return getThreadPaymentItem(
                      payment,
                      theme,
                      'auto',
                      1,
                      isShowhr,
                      48,
                      SelectedTabEnum.PAYMENTS,
                      true
                    );
                  }
                )}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
