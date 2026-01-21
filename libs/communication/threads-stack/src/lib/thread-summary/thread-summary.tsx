import { useState } from 'react';

import {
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
  getCurrentChannelId,
  GroupSubTypeEnum,
  ChannelTypeEnum,
  GroupTypeEnum,
} from '@zonofi/seller-rtk-store';

import {
  SHARED_SVGS,
  SelectedTabEnum,
  ThemeContext,
  TogglePopUp,
  colors,
  globalStyles,
  formatPhoneNumber,
  Chips,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect, useMemo } from 'react';
import { getThreadOrderItem } from '../thread-orders/thread-orders';
import { getThreadInvoiceItem } from '../thread-invoices/thread-invoices';
import { getThreadPaymentItem } from '../thread-payments/thread-payments';
import './styles.scss';
import '../group-thread-details/group-thread-details.scss';
import {
  getCalculatedAmount,
  getFormattedAmount,
  titleTruncate,
} from '@zonofi/common';
import _, { isEmpty } from 'lodash';
import { TailSpin } from 'react-loader-spinner';
import { Avatar } from '@zonofi/chats-web';
import { CustomerSegmentDrawer } from '@zonofi/seller-design-system';
import { useGetChannelDetails, ChatSVGS } from '@zonofi/chats-common';
import { IdentifyCustomerButton } from '../identify-customer';
import { ZoAvatar, ZoButton } from '@zonofi/zo-components';
import {
  CustomerSelectionDropdown,
  SubtypeClassification,
} from '../group-thread-details/components';
import { SelectedCustomer } from '../group-thread-details/hooks/interface';

interface ThreadSummaryProps {
  onIdentifyPress: () => void;
  isGroupThread?: boolean;
  groupInfo?: {
    profilePic?: string;
    channelId: string;
    groupName: string;
    description?: string;
    channelType: string;
    channelSubtype: GroupSubTypeEnum | null;
    showSubtypeEdit: boolean;
    setShowSubtypeEdit: (value: boolean) => void;
    subTypeLabels: Record<string, string>;
    selectedCustomer: SelectedCustomer | null;
    existenChannelSubType: GroupSubTypeEnum | null;
    setChannelSubtype: React.Dispatch<
      React.SetStateAction<GroupSubTypeEnum | null>
    >;
    setSelectedCustomer: (customer: any) => void;
    taggedCustomerId: string;
    onUpdateChannelSubtype: () => void;
    subTypeError: string;
  };
}

export const ThreadSummary: React.FC<ThreadSummaryProps> = ({
  onIdentifyPress,
  isGroupThread = false,
  groupInfo,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const [segmentDrawerType, setSegmentDrawerType] = useState<
    null | 'remove' | 'assign'
  >(null);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchSummary, summaryResponse] = useLedgerSummaryReportMutation();
  const [fetchLatestOrders, latestOrdersResponse] = useListOrdersMutation();
  const [fetchLatestInvoices, latestInvoicesResponse] =
    useLazyGetInvoiceListQuery();
  const [fetchPayments, latestPaymentsResponse] =
    useGetCustomerPaymentsMutation();
  const { getChannelDetails } = useGetChannelDetails({});
  const channel = useAppSelector(getCurrentChannel);

  const showIdentify = useMemo(() => {
    const { customerLifeCycleGroups = [] } = channel?.customerInfo || {};
    return customerLifeCycleGroups.some(({ name }) => name === 'New Lead');
  }, [channel?.customerInfo]);

  const customerSegment = channel?.customerInfo?.segments;
  const updatedChipSegment = customerSegment?.map((each) => ({
    text: each?.name,
  }));
  const [tab, setTab] = useState(0);

  const customerRoutes = channel?.customerInfo?.routes;
  const updatedChipRoute = customerRoutes?.map((each) => ({
    text: each?.name,
  }));

  const channelId = useAppSelector(getCurrentChannelId);
  const customerIdObj = [{ id: channel?.customerId }];
  const customer = channel?.customerInfo;

  const title = titleTruncate(
    channel?.channelName ?? channel?.customerName ?? '',
    50
  );
  function refreshCustomerScreen(): void {
    setSegmentDrawerType(null);
    if (channel?.id) {
      getChannelDetails(channel?.id);
    }
  }

  useEffect(() => {
    if (channel?.customerId) {
      const ledgerSummaryData = {
        pageNo: 1,
        pageSize: 20,
        sellerWorkspaceId: selectedPrincipal.sellerId,
        inviteIds: [channel.customerId],
      };
      fetchSummary(ledgerSummaryData);
      fetchLatestOrders({
        params: {
          customerWorkspaceId: selectedPrincipal?.customerId,
          workspaceId: selectedPrincipal?.sellerId,
        },
        body: {
          workspaceId: selectedPrincipal?.sellerId,
          customerId: selectedPrincipal?.inviteId,
          pageNo: 1,
          skip: 0,
          pageSize: 2,
          sortBy: 'orderDate',
          sortDirection: 'DESC',
          includeCustomer: true,
          includeSummary: true,
          includeInvoice: true,
          includeStatus: true,
          startDate: moment(new Date(moment().subtract(1, 'month').format()))
            .format()
            .toString(),
          endDate: moment(new Date(moment().format())).format().toString(),
          searchKeyword: '',
          filterModel: {
            customerIds: [channel.customerId ?? ''],
          },
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
        },
        dispatchFilters: false,
      });
      fetchLatestInvoices({
        startDate: `${moment(
          new Date(moment().subtract(1, 'month').format('YYYY-MM-DD')),
          'DD/MM/YYYY'
        ).format('YYYY-MM-DD')} 00:00:00`,
        endDate: `${moment(
          new Date(moment().format('YYYY-MM-DD')),
          'DD/MM/YYYY'
        ).format('YYYY-MM-DD')} 23:59:59`,
        pageNo: 1,
        pageSize: 2,
        sortBy: 'orderDate',
        sortDirection: 'DESC',

        workspaceId: selectedPrincipal?.sellerId,
        inviteId: channel?.customerId,
      });
      fetchPayments({
        startDate: moment(new Date(moment().subtract(1, 'month').format()))
          .format()
          .toString(),
        endDate: moment(new Date(moment().format())).format().toString(),
        pageNo: 1,
        pageSize: 2,
        sellerWorkspaceId: selectedPrincipal.sellerId,
        includeSettlement: false,
        inviteIds: channel?.customerId,
      });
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
    Icon: any,
    marginLeft: number,
    marginRight: number,
    marginBottom: number,
    width: number,
    height: number
  ) => {
    return (
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          marginBottom,
        }}
      >
        {typeof Icon === 'string' ? (
          <img
            src={Icon}
            style={{ marginRight, marginLeft }}
            alt=""
            width={width}
            height={height}
          />
        ) : (
          <Icon color="#676769" width={width} height={height} />
        )}
        <div
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font12,
            color: '#8C8C8C',
            fontWeight: 400,
            fontSize: 12,
            marginRight: 16,
          }}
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
              fontWeight: 500,
              ...globalStyles.font14,
              color,
            }}
            className="comms-font-size-regular"
          >
            {value !== '-'
              ? Number(value) < 0
                ? `-${getCalculatedAmount(
                    Math.abs(Number(value)).toString(),
                    true
                  )}`
                : getCalculatedAmount(value?.toString(), true)
              : '-'}
          </div>
          {value !== '-' && (
            <TogglePopUp
              heading={''}
              value={getFormattedAmount(Number(value), true)}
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

  const customerDetails = useMemo(() => {
    return {
      name: channel?.customerIsLoading ? '-----' : (customer?.name ?? 'N/A'),
      mobile: channel?.customerIsLoading
        ? '-----'
        : customer?.phone || customer?.mobile || customer?.telephone,
      email: channel?.customerIsLoading ? '-----' : (customer?.email ?? 'N/A'),
    };
  }, [channelId, JSON.stringify(channel), JSON.stringify(customer)]);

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
        overflowX: 'hidden',
        marginRight: -3,
        ...globalStyles.displayFlex,
        ...globalStyles.flex1,
        ...globalStyles.flexColumn,
      }}
    >
      {isGroupThread && groupInfo ? (
        <div
          className="group-thread-details-body"
          style={{
            overflow: 'visible',
            flex: 'none',
            padding: '12px',
            paddingBottom: 0,
          }}
        >
          <div className="group-info">
            {groupInfo.profilePic ? (
              <img
                src={groupInfo.profilePic}
                alt="group-avatar"
                className="group-info-avatar-img"
              />
            ) : (
              <div className="avatar-with-icon">
                <Avatar
                  id={groupInfo.channelId}
                  size="small"
                  title={groupInfo.groupName}
                  isChannel={true}
                  variant={
                    groupInfo.channelSubtype === GroupSubTypeEnum.CUST
                      ? 'group'
                      : 'user'
                  }
                />
                {channel?.type !== ChannelTypeEnum.CUSTOMERTHREAD &&
                  channel?.type !== 'CUST' && (
                    <div className="avatar-icon-badge">
                      <img
                        src={
                          groupInfo.channelSubtype === 'THG' ||
                          groupInfo.channelSubtype === 'BROD'
                            ? SHARED_SVGS.ZotokCircle
                            : ChatSVGS.WhatsappIcon
                        }
                        alt="status"
                      />
                    </div>
                  )}
                {groupInfo.channelType === GroupTypeEnum.WAHA &&
                  groupInfo.channelSubtype === GroupSubTypeEnum.CUST && (
                    <div className={`avatar-icon-badge waha`}>
                      <img
                        src={ChatSVGS.WhatsappWhiteBorder}
                        alt="status"
                        className="waha-icon"
                      />
                    </div>
                  )}
              </div>
            )}
            <div className="group-info-name ">
              <span className="group-info-name-text primary-font-regular">
                {groupInfo.groupName}
              </span>
            </div>
            {groupInfo.description && (
              <span className="group-info-description primary-font-regular">
                {groupInfo.description}
              </span>
            )}
            <span className="group-info-underline"></span>
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                gap: '12px',
                justifyContent: 'space-between',
              }}
            >
              <div className="group-info-type">
                <div className="group-info-type-left">
                  <span className="group-info-type-left-title primary-font-regular">
                    Group Type
                  </span>
                  <span className="group-info-type-left-description primary-font-regular">
                    {groupInfo.channelType} Group
                  </span>
                </div>
              </div>
              {groupInfo.channelSubtype && !groupInfo.showSubtypeEdit && (
                <div className="group-info-type">
                  <div className="group-info-type-left">
                    <span className="group-info-type-left-title primary-font-regular">
                      classification
                    </span>

                    <span className="group-info-type-left-description primary-font-regular">
                      {groupInfo.subTypeLabels[groupInfo.channelSubtype ?? '']}
                    </span>
                  </div>
                  {groupInfo.channelType === 'WAHA' && (
                    <img
                      src={SHARED_SVGS.EditBlackIcon}
                      alt="edit-icon"
                      className="group-thread-details-header-right-edit"
                      onClick={() => groupInfo.setShowSubtypeEdit(true)}
                      width={20}
                      height={20}
                    />
                  )}
                </div>
              )}
            </div>
            {groupInfo.selectedCustomer?.name &&
              groupInfo.channelSubtype === 'CUST' &&
              !groupInfo.showSubtypeEdit && (
                <div className="group-info-customer-list">
                  <span className="group-info-customer-list-title primary-font-regular">
                    Customers
                  </span>
                  <div className="group-info-customer">
                    <ZoAvatar title={groupInfo.selectedCustomer?.name} />
                    <div className="group-info-customer-container">
                      <span className="group-info-customer-container-title primary-font-regular">
                        {groupInfo.selectedCustomer?.name}
                      </span>
                      <span className="group-info-customer-container-description primary-font-regular">
                        {groupInfo.selectedCustomer?.phone}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            {groupInfo.channelType === 'WAHA' &&
              (groupInfo.showSubtypeEdit ||
                !groupInfo.existenChannelSubType) && (
                <div className="group-type-selection">
                  <div className="group-type-selection-classification">
                    <SubtypeClassification
                      channelSubtype={groupInfo.channelSubtype}
                      setChannelSubtype={groupInfo.setChannelSubtype}
                    />
                    {groupInfo.channelSubtype === GroupSubTypeEnum.CUST && (
                      <CustomerSelectionDropdown
                        onSelect={(customer) => {
                          groupInfo.setSelectedCustomer(customer);
                        }}
                        selectedCustomer={groupInfo.selectedCustomer}
                        setSelectedCustomer={groupInfo.setSelectedCustomer}
                        taggedCustomerId={groupInfo.taggedCustomerId}
                      />
                    )}
                    {groupInfo.subTypeError && (
                      <span className="group-type-selection-error primary-font-regular">
                        {groupInfo.subTypeError}*
                      </span>
                    )}
                  </div>

                  <div className="group-type-selection-footer">
                    {groupInfo.existenChannelSubType && (
                      <ZoButton
                        onClick={() => {
                          groupInfo.setShowSubtypeEdit(false);
                        }}
                        label={'Cancel'}
                        variant="secondary"
                        className="save-btn"
                      />
                    )}
                    <ZoButton
                      onClick={groupInfo.onUpdateChannelSubtype}
                      label={'Save'}
                      className="save-btn"
                    />
                  </div>
                </div>
              )}
          </div>
        </div>
      ) : (
        <div
          style={{
            // borderBottom: 'none',
            backgroundColor: '#fff',
            border: '1px solid #d9d9d9',
            borderRadius: 8,
            height: 'auto',
            flexDirection: 'column',
            display: 'flex',
            margin: 12,
            paddingTop: 12,
            paddingBottom: 8,
            marginBottom: 0,
          }}
        >
          <div>
            <div className="pn-header__left thread-summary">
              <Avatar
                size="medium"
                title={title}
                id={channel?.id ?? ''}
                variant={customer?.isActive === 0 ? 'locked' : 'user'}
                emojiId={channel?.emojiId}
              />
              <div>
                <div
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.mB2,
                    fontFamily: 'Segoe-UI-VF',
                    fontWeight: 400,
                  }}
                  className="pn-header__left__text thread-summary-text comms-font-size-regular"
                >
                  {title}
                  <img
                    src={
                      customer?.isActive === 0
                        ? SHARED_SVGS?.LockIconNew
                        : SHARED_SVGS?.UnLockIconNew
                    }
                    alt="summaryIsActive"
                  />
                </div>

                {segmentDrawerType !== null && (
                  <CustomerSegmentDrawer
                    isOpen={segmentDrawerType !== null}
                    tab={tab}
                    onClose={() => setSegmentDrawerType(null)}
                    type={segmentDrawerType}
                    selectedCustomers={
                      customerIdObj.filter((c) => c.id !== undefined) as any
                    }
                    refreshCustomerScreen={refreshCustomerScreen}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="thread-summary-customer-details-container">
            <div style={{ borderBottom: '1px solid #F0F0F0' }}>
              <div className="thread-summary-name-mobile">
                {renderDetailItem(
                  customerDetails?.name,
                  SHARED_SVGS.UserIcon,
                  0,
                  5,
                  8,
                  16,
                  16
                )}
                {renderDetailItem(
                  channel?.customerIsLoading
                    ? '-----'
                    : customerDetails?.mobile
                      ? formatPhoneNumber(customerDetails?.mobile)
                      : 'N/A',
                  SHARED_SVGS.PhoneIcon,
                  0,
                  4,
                  8,
                  16,
                  16
                )}
              </div>

              {renderDetailItem(
                customerDetails?.email,
                SHARED_SVGS.Email,
                3,
                8.6,
                0,
                11,
                13
              )}
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.flexRowAlCenter,
                  paddingTop: 8,
                  paddingBottom: 8,
                  gap: 4,
                }}
              >
                <img
                  src={SHARED_SVGS.Location}
                  alt={''}
                  style={{ height: 13, width: 15, ...globalStyles.mB0 }}
                />
                <div
                  style={{
                    ...theme.fontConfig.regular,
                    ...globalStyles.font12,
                    color: '#8C8C8C',
                    fontWeight: 400,
                    fontSize: 12,
                  }}
                >
                  {!isEmpty(customer) && !isEmpty(customer?.cityName)
                    ? `${customer?.cityName ?? 'NA'}`
                    : 'N/A'}
                </div>
              </div>
              {showIdentify && (
                <IdentifyCustomerButton onClick={onIdentifyPress} />
              )}
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '4px',
                fontFamily: 'Segoe-UI-VF',
                alignSelf: 'stretch',
                marginTop: 8,
                marginBottom: 8,
                marginLeft: 4,
                marginRight: 4,
              }}
            >
              <span
                className="summary-route-header"
                style={{ fontFamily: 'Segoe-UI-VF' }}
              >
                segments
              </span>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  maxHeight: 'calc(2 * 1.5em)',
                  overflow: 'hidden',
                }}
              >
                <Chips tags={updatedChipSegment || []} />
                <button
                  onClick={() => {
                    setSegmentDrawerType('assign');
                    setTab(1);
                  }}
                  className="summary-route-button"
                >
                  <img
                    src={SHARED_SVGS?.PlusIconBlack}
                    alt="AddCircle"
                    width={12}
                    height={12}
                  />
                  <p
                    className="summary-route-add"
                    style={{ fontFamily: 'Segoe-UI-VF' }}
                  >
                    Add
                  </p>
                </button>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '4px',
                fontFamily: 'Segoe-UI-VF',
                alignSelf: 'stretch',
                margin: 4,
              }}
            >
              <span
                className="summary-route-header"
                style={{ fontFamily: 'Segoe-UI-VF' }}
              >
                routes
              </span>
              <div>
                <Chips tags={updatedChipRoute || []} />
                <button
                  onClick={() => {
                    setSegmentDrawerType('assign');
                    setTab(0);
                  }}
                  className="summary-route-button"
                >
                  <img
                    src={SHARED_SVGS?.PlusIconBlack}
                    alt="AddCircle"
                    width={12}
                    height={12}
                  />
                  <p
                    className="summary-route-add"
                    style={{ fontFamily: 'Segoe-UI-VF' }}
                  >
                    Add
                  </p>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        className="thread-summary-container"
        style={{
          minHeight: latestOrdersResponse?.isLoading ? 249 : undefined,
          marginBottom: 0,
        }}
      >
        <div
          style={{
            ...theme.fontConfig.semiBold,
            ...globalStyles.font14,
            color: '#000',
            ...globalStyles.mL14,

            fontWeight: 500,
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
        <div
          className="thread-invoice-hr-line"
          style={{
            width: 'auto',
            backgroundColor: '#d9d9d9',
            marginTop: 8,
            marginBottom: 8,
            height: 1,
          }}
        />
        <div className="thread-summary-cards" style={{ paddingTop: 0 }}>
          {cards?.map?.((x) =>
            renderSummaryCard(x?.heading, x?.value?.toString(), x?.color)
          )}
        </div>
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
          <div className="thread-summary-container" style={{ marginBottom: 0 }}>
            <div
              className="comms-font-size-regular"
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.font14,
                color: '#000',
                ...globalStyles.mL14,

                fontWeight: 500,
              }}
            >
              Recent Invoices
            </div>
            <div
              className="thread-invoice-hr-line"
              style={{
                width: 'auto',
                backgroundColor: '#d9d9d9',
                marginTop: 8,
                marginBottom: 8,
                height: 1,
              }}
            />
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
                  48,
                  SelectedTabEnum.DETAILS,
                  true
                );
              })}
            </div>
          </div>
        )
      )}

      {!_.isEmpty(latestOrders) && (
        <div className="thread-summary-container" style={{ marginBottom: 0 }}>
          <div
            className="comms-font-size-regular"
            style={{
              ...theme.fontConfig.semiBold,
              ...globalStyles.font14,
              color: '#000',
              ...globalStyles.mL14,

              fontWeight: 500,
            }}
          >
            Recent Orders
          </div>
          <div
            className="thread-invoice-hr-line"
            style={{
              width: 'auto',
              backgroundColor: '#d9d9d9',
              marginTop: 8,
              marginBottom: 8,
              height: 1,
            }}
          />
          {latestOrders.map((order: OrderData, index) => {
            const isShowhr = latestOrders?.length - 1 === index ? false : true;
            return getThreadOrderItem(
              order,
              theme,
              'auto',
              0,
              isShowhr,
              48,
              SelectedTabEnum.DETAILS,
              true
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
              ...globalStyles.font14,
              color: '#000',
              ...globalStyles.mL14,
              marginBottom: 0,
              fontWeight: 500,
            }}
          >
            Recent Payments
          </div>
          <div
            className="thread-invoice-hr-line"
            style={{
              width: 'auto',
              backgroundColor: '#d9d9d9',
              marginTop: 8,
              marginBottom: 8,
              height: 1,
            }}
          />
          {latestPayments.map((payment: PaymentList, index) => {
            const isShowhr = latestOrders?.length - 1 === index ? false : true;
            return getThreadPaymentItem(
              payment,
              theme,
              'auto',
              0,
              isShowhr,
              48,
              SelectedTabEnum.DETAILS,
              true
            );
          })}
        </div>
      )}
    </div>
  );
};
