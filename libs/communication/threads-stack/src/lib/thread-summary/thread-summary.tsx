import {
  Invoice,
  OrderData,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetCustomerInvoicesMutation,
  useLazyGetCustomerListSearchQuery,
  useLazyGetInvoiceListQuery,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import {
  CustomerListStatusTag,
  SHARED_SVGS,
  ThemeContext,
  TogglePopUp,
  colors,
  globalStyles,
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
import './styles.scss';
import {
  getCalculatedAmount,
  getFormattedAmount,
  titleTruncate,
} from '@zonofi/common';
import _ from 'lodash';
import { TailSpin } from 'react-loader-spinner';

interface ThreadPaymentProps {}

export const ThreadSummary: React.FC<ThreadPaymentProps> = () => {
  const { theme } = React.useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [fetchCustomer, customerResponse] = useLazyGetCustomerListSearchQuery();
  const [fetchLatestOrders, latestOrdersResponse] = useListOrdersMutation();
  const [fetchLatestInvoices, latestInvoicesResponse] =
    useLazyGetInvoiceListQuery();

  const channel = useAppSelector(getCurrentChannel);

  const title = titleTruncate(channel?.channelName ?? '', 50);

  // const workspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    if (channel?.customerId) {
      const ledgerSummaryData = {
        startDate: moment(
          new Date(moment().subtract(365, 'days').format('YYYY-MM-DD'))
        ).format('YYYY-MM-DD'),
        endDate: moment(new Date(moment().format('YYYY-MM-DD'))).format(
          'YYYY-MM-DD'
        ),
        sellerWorkspaceId: selectedPrincipal.sellerId,
        inviteId: channel.customerId,
        includeOpeningBalance: true,
      };
      const customerPayload = {
        workspaceId: selectedPrincipal.sellerId,
        includeCustomerGroupAssignments: 1,
        includeWorkspaceMembers: 1,
        searchKey: '',
        inviteIds: [channel?.customerId],
        includeTeamCustomersMapping: true,
      };

      fetchSummary(ledgerSummaryData);
      fetchCustomer(customerPayload);
      fetchLatestOrders(getOrderListPyload(selectedPrincipal, channel));
      fetchLatestInvoices(getInvoicePayload(selectedPrincipal, channel));
    }
  }, [channel]);

  const summaryData = summaryResponse?.data?.customers?.[0];

  let cards = [
    {
      heading: 'Total Outstanding',
      value: summaryData?.outStandingBalance ?? 0,
      color: theme.text.primary,
      isButton: false,
    },
    {
      heading: 'Over Due',
      value: summaryData?.overdueAmount ?? 0,
      color: '#EA0500',
      isButton: false,
    },
    {
      heading: 'Available Limit',
      value:
        (summaryData?.creditLimit ?? 0) - (summaryData?.overdueAmount ?? 0) ??
        0,
      color: colors.middleGreen.color,
      isButton: false,
      buttonAction: () => {},
    },
    {
      heading: 'Total Limit',
      value: summaryData?.creditLimit ?? 0,
      color: theme.text.primary,
      isButton: false,
    },
  ];

  const renderDetailItem = (
    name: string,
    icon: any,
    marginLeft: number,
    marginRight: number
  ) => {
    return (
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          ...globalStyles.mB3,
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
          width: '46.5%',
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
            {Number(value) < 0
              ? `-${getCalculatedAmount(Math.abs(Number(value)).toString())}`
              : getCalculatedAmount(value?.toString())}
          </div>
          <TogglePopUp heading={''} value={getFormattedAmount(Number(value))} />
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
    name: customerResponse?.isLoading
      ? '-----'
      : customerResponse?.data?.customers?.[0]?.name ?? '<Not Available>',
    mobile: customerResponse?.isLoading
      ? '-----'
      : customerResponse?.data?.customers?.[0]?.mobile ?? '<Not Available>',
    email: customerResponse?.isLoading
      ? '-----'
      : customerResponse?.data?.customers?.[0]?.email ?? '<Not Available>',
  };
  const orders_ = latestOrdersResponse?.data?.order?.slice();
  const invoices_ = latestInvoicesResponse?.data?.invoices?.slice();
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

  return (
    <div style={globalStyles.flexColumn}>
      <div className="pn-header" style={{ borderBottom: 'none', padding: 16 }}>
        <div className="pn-header__left">
          <Avatar
            size="small"
            title={title}
            id={channel?.id}
            emoji={channel?.emojiId}
          />
          <div>
            <div
              style={{
                ...globalStyles.flexRow,
                ...globalStyles.flexColumnAlCenter,
              }}
            >
              <div
                style={theme.fontConfig.semiBold}
                className="pn-header__left__text comms-font-size-regular"
              >
                {title}
              </div>
              {channel?.isActive === false && (
                <CustomerListStatusTag isActive={channel?.isActive} />
              )}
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
                style={{ height: 16, width: 14 }}
              />
              <div
                style={{
                  ...theme.fontConfig.regular,
                  ...globalStyles.font12,
                  color: '#808285',
                }}
                className="comms-font-size-regular"
              >
                {customerResponse?.data?.customers
                  ? `${
                      customerResponse?.data?.customers?.[0]?.cityName ??
                      '<Not Available>'
                    }`
                  : ''}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="thread-summary-customer-details-container">
        {renderDetailItem(customerDetails?.name, SHARED_SVGS.UserIcon, 0, 5)}
        {renderDetailItem(customerDetails?.mobile, SHARED_SVGS.PhoneIcon, 0, 4)}
        {renderDetailItem(customerDetails?.email, SHARED_SVGS.Email, 3, 6.6)}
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
                  50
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
            return getThreadOrderItem(order, theme, 'auto', 0, isShowhr, 50);
          })}
        </div>
      )}
    </div>
  );
};
