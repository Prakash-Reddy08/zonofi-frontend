import {
  CustomerData,
  Invoice,
  OrderData,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLedgerSummaryReportMutation,
  useLazyGetInvoiceListQuery,
  useListOrdersMutation,
  useGetCustomerPaymentsMutation,
  PaymentList,
} from '@zonofi/seller-rtk-store';
import {
  CustomerListStatusTag,
  SHARED_SVGS,
  SelectedTabEnum,
  ThemeContext,
  TogglePopUp,
  colors,
  globalStyles,
  formatPhoneNumber,
} from '@zonofi/shared';
import moment from 'moment';
import { Avatar } from '@zonofi/communication-chats-stack';
import React, { useEffect } from 'react';
import {
  getOrderListPyload,
  getThreadOrderItem,
} from '../thread-orders/thread-orders';
import {
  getInvoicePayload,
  getThreadInvoiceItem,
} from '../thread-invoices/thread-invoices';
import {
  getThreadPaymentItem,
  getPaymentListPyload,
} from '../thread-payments/thread-payments';
import './styles.scss';
import {
  getCalculatedAmount,
  getFormattedAmount,
  titleTruncate,
} from '@zonofi/common';
import _ from 'lodash';
import { TailSpin } from 'react-loader-spinner';

interface ThreadPaymentProps {
  customers: CustomerData[];
  isCustomerLoading: boolean;
}

export const ThreadSummary: React.FC<ThreadPaymentProps> = ({
  customers,
  isCustomerLoading,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchSummary, summaryResponse] = useLedgerSummaryReportMutation();
  const [fetchLatestOrders, latestOrdersResponse] = useListOrdersMutation();
  const [fetchLatestInvoices, latestInvoicesResponse] =
    useLazyGetInvoiceListQuery();
  const [fetchPayments, latestPaymentsResponse] =
    useGetCustomerPaymentsMutation();

  const channel = useAppSelector(getCurrentChannel);

  const title = titleTruncate(channel?.channelName ?? '', 50);

  useEffect(() => {
    if (channel?.customerId) {
      const ledgerSummaryData = {
        pageNo: 1,
        pageSize: 20,
        sellerWorkspaceId: selectedPrincipal.sellerId,
        inviteIds: [channel.customerId],
      };
      fetchSummary(ledgerSummaryData);
      fetchLatestOrders(getOrderListPyload(selectedPrincipal, channel));
      fetchLatestInvoices(getInvoicePayload(selectedPrincipal, channel));
      fetchPayments(getPaymentListPyload(selectedPrincipal, channel));
    }
  }, [channel?.id, channel?.customerId]);

  const summaryData = summaryResponse?.data?.data?.[0];

  const cards = [
    {
      heading: 'Total Outstanding',
      value: summaryData?.outstandingAmt ?? '-',
      color: theme.text.primary,
      isButton: false,
    },
    {
      heading: 'Over Due',
      value: summaryData?.overdueAmt ?? '-',
      color: '#EA0500',
      isButton: false,
    },
    {
      heading: 'Available Limit',
      value: summaryData?.availableLimit ?? '-',
      color: colors.middleGreen.color,
      isButton: false,
      buttonAction: () => {},
    },
    {
      heading: 'Total Limit',
      value: summaryData?.creditLimit ?? '-',
      color: theme.text.primary,
      isButton: false,
    },
  ];

  const renderDetailItem = (
    name: string,
    icon: any,
    marginLeft: number,
    marginRight: number,
    marginBottom: number
  ) => {
    return (
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          marginBottom,
        }}
      >
        <img src={icon} style={{ marginRight, marginLeft }} alt="" />
        <div
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font12,
            color: '#676769',
          }}
          className="comms-font-size-regular"
        >
          {name}
        </div>
      </div>
    );
  };

  const renderSummaryCard = (heading: string, value: string, color: string) => {
    return (
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexColumn,
          width: '45%',
          ...globalStyles.pL14,
          ...globalStyles.pB14,
        }}
      >
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcFlexStart,
          }}
        >
          <div
            style={{
              ...theme.fontConfig.semiBold,
              ...globalStyles.font14,
              color,
            }}
            className="comms-font-size-regular"
          >
            {value !== '-'
              ? Number(value) < 0
                ? `-${getCalculatedAmount(Math.abs(Number(value)).toString())}`
                : getCalculatedAmount(value?.toString())
              : '-'}
          </div>
          {value !== '-' && (
            <TogglePopUp
              heading={''}
              value={getFormattedAmount(Number(value))}
            />
          )}
        </div>
        <div
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font12,
            color: '#676769',
          }}
          className="comms-font-size-regular"
        >
          {heading}
        </div>
      </div>
    );
  };

  const customerDetails = {
    name: isCustomerLoading
      ? '-----'
      : customers?.[0]?.name ?? '<Not Available>',
    mobile: isCustomerLoading ? '-----' : customers?.[0]?.mobile,
    email: isCustomerLoading
      ? '-----'
      : customers?.[0]?.email ?? '<Not Available>',
  };
  const orders_ = latestOrdersResponse?.data?.order?.slice();
  const invoices_ = latestInvoicesResponse?.data?.invoices?.slice();
  const payments_ = latestPaymentsResponse?.data?.payments?.slice();
  const latestOrders =
    orders_
      ?.sort(
        (a, b) =>
          new Date(b?.documentDate).getTime() -
            new Date(a?.documentDate).getTime() ||
          parseInt(b?.documentDate.slice(-3)) -
            parseInt(a?.documentDate.slice(-3))
      )
      ?.slice(0, 2) ?? [];

  const latestInvoices =
    invoices_
      ?.sort(
        (a, b) =>
          new Date(b?.invoiceDate).getTime() -
            new Date(a?.invoiceDate).getTime() ||
          parseInt(b?.invoiceDate.slice(-3)) -
            parseInt(a?.invoiceDate.slice(-3))
      )
      ?.slice(0, 2) ?? [];
  const latestPayments =
    payments_
      ?.sort(
        (a, b) =>
          new Date(b?.paymentDate).getTime() -
            new Date(a?.paymentDate).getTime() ||
          parseInt(b?.paymentDate?.slice(-3)) -
            parseInt(a?.paymentDate?.slice(-3))
      )
      ?.slice(0, 2) ?? [];
  return (
    <div
      style={{
        overflowY: 'scroll',
        height: '90.5vh',
        marginRight: -3,
        ...globalStyles.flexColumn,
      }}
    >
      <div className="pn-header" style={{ borderBottom: 'none', padding: 16 }}>
        <div className="pn-header__left">
          <Avatar
            size="small"
            title={title}
            id={channel?.id}
            imgUrl={
              customers?.[0]
                ? customers?.[0]?.isActive === 1
                  ? ''
                  : isCustomerLoading
                  ? ''
                  : SHARED_SVGS.LockIcon
                : ''
            }
            emoji={channel?.emojiId}
          />
          <div>
            <div
              style={{ ...theme.fontConfig.semiBold, ...globalStyles.mB2 }}
              className="pn-header__left__text comms-font-size-regular"
            >
              {title}
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <img
                src={SHARED_SVGS.Location}
                alt={''}
                style={{ height: 16, width: 14, ...globalStyles.mR4 }}
              />
              <div
                style={{
                  ...theme.fontConfig.regular,
                  ...globalStyles.font12,
                  color: '#808285',
                }}
                className="comms-font-size-regular"
              >
                {customers
                  ? `${customers?.[0]?.cityName ?? '<Not Available>'}`
                  : ''}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="thread-summary-customer-details-container">
        {renderDetailItem(customerDetails?.name, SHARED_SVGS.UserIcon, 0, 5, 8)}
        {renderDetailItem(
          isCustomerLoading
            ? '-----'
            : customerDetails?.mobile
            ? formatPhoneNumber(customerDetails?.mobile)
            : '<Not Available>',
          SHARED_SVGS.PhoneIcon,
          0,
          4,
          8
        )}
        {renderDetailItem(customerDetails?.email, SHARED_SVGS.Email, 3, 8.6, 0)}
      </div>

      <div
        className="thread-summary-container"
        style={{
          minHeight: latestOrdersResponse?.isLoading ? 249 : undefined,
        }}
      >
        <div
          style={{
            ...theme.fontConfig.semiBold,
            ...globalStyles.font12,
            color: '#808285',
            ...globalStyles.mL14,
            ...globalStyles.font12,
          }}
          className="comms-font-size-regular"
        >
          Ledger
        </div>
        <div
          style={{
            ...theme.fontConfig.regular,
            color: '#808285',
            ...globalStyles.mL14,
            ...globalStyles.font12,
          }}
        >
          {summaryData?.updatedAt &&
            `Last updated at ${moment(new Date(summaryData?.updatedAt)).format(
              'Do MMM, YYYY'
            )}`}
        </div>
        <div className="thread-summary-cards">
          {cards?.map?.((x) =>
            renderSummaryCard(x?.heading, x?.value?.toString(), x?.color)
          )}
        </div>
        {latestInvoicesResponse?.isFetching ||
        latestInvoicesResponse?.isLoading ? (
          <div className="thread-summary-card-loader">
            <TailSpin
              height={40}
              width={40}
              color={'#6ABE4D'}
              strokeWidth={2.6}
            />
          </div>
        ) : (
          !_.isEmpty(latestInvoices) && (
            <div className="thread-summary-cards" style={{ paddingTop: 0 }}>
              {latestInvoices?.map((invoice: Invoice, index) => {
                const isShowhr =
                  latestInvoices?.length - 1 === index ? false : true;

                return getThreadInvoiceItem(
                  invoice,
                  theme,
                  '100%',
                  0,
                  isShowhr,
                  50,
                  SelectedTabEnum.DETAILS,
                  false
                );
              })}
            </div>
          )
        )}
      </div>
      {!_.isEmpty(latestOrders) && (
        <div className="thread-summary-container">
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.semiBold,
              color: '#808285',
              ...globalStyles.font12,
              ...globalStyles.mL14,
            }}
          >{`0${latestOrders?.length} Active Orders`}</div>
          {latestOrders.map((order: OrderData, index) => {
            const isShowhr = latestOrders?.length - 1 === index ? false : true;
            return getThreadOrderItem(
              order,
              theme,
              'auto',
              0,
              isShowhr,
              50,
              SelectedTabEnum.DETAILS,
              false
            );
          })}
        </div>
      )}
      {!_.isEmpty(latestPayments) && (
        <div className="thread-summary-container">
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.semiBold,
              color: '#808285',
              ...globalStyles.font12,
              ...globalStyles.mL14,
            }}
          >{`0${latestPayments?.length} Active Payments`}</div>
          {latestPayments.map((payment: PaymentList, index) => {
            const isShowhr = latestOrders?.length - 1 === index ? false : true;
            return getThreadPaymentItem(
              payment,
              theme,
              'auto',
              0,
              isShowhr,
              50,
              SelectedTabEnum.DETAILS,
              false
            );
          })}
        </div>
      )}
    </div>
  );
};
