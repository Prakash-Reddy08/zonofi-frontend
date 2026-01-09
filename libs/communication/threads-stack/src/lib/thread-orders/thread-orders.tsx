import {
  ChannelDetails,
  ListOrderRequest,
  OrderData,
  OrderImportSourceEnum,
  dispatch,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useListOrdersMutation,
  updateChatActionDrawer,
  PrincipalWorkspaceDetails,
  getCurrentChannel,
} from '@zonofi/seller-rtk-store';
import { TailSpin } from 'react-loader-spinner';
import {
  SHARED_SVGS,
  SelectedTabEnum,
  Theme,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect } from 'react';
import _ from 'lodash';
import './styles.scss';
import { ChatActionType, getFormattedAmount } from '@zonofi/common';
import { OrderStatusTags } from '@zonofi/commerce-common';
import { EmptyView } from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface ThreadOrdersProps {
  goBack: () => void;
}

export const getOrderListPyload = (
  selectedPrincipal: PrincipalWorkspaceDetails,
  channel: ChannelDetails
) => {
  const ListOrderRequest: ListOrderRequest = {
    params: {
      customerWorkspaceId: selectedPrincipal?.customerId,
      workspaceId: selectedPrincipal?.sellerId,
    },
    body: {
      workspaceId: selectedPrincipal?.sellerId,
      customerId: selectedPrincipal?.inviteId,
      pageNo: 1,
      skip: 0,
      pageSize: 100,
      sortBy: 'orderDate',
      sortDirection: 'DESC',
      includeCustomer: true,
      includeSummary: true,
      includeInvoice: true,
      includeStatus: true,
      startDate: moment(new Date(moment().subtract(365, 'days').format()))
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
  };
  return ListOrderRequest;
};

const getStatus = (status: string) => {
  switch (status?.toUpperCase()) {
    case 'SUBMITTEDBYCUSTOMER':
      return 'SUBMITTED';
    case 'APPROVED':
      return 'APPROVED BY CFA';
    case 'WaitingForCNF':
      return 'WAITING FOR CNF';
    default:
      return status;
  }
};

export const getThreadOrderItem = (
  order: OrderData,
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
              type:
                getStatus(order.status) === 'Draft'
                  ? ChatActionType.CREATE_ORDER
                  : ChatActionType.VIEW_ORDER,
              animations: false,
              entityId:
                order?.poFile.importSource === OrderImportSourceEnum.MANUAL
                  ? String(order?.id)
                  : order?.poFile.id || order?.poFile?.poNumber,
              customerId: order?.customerId,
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
            src={COMMS_SVGS.ChatAvatarOrderIcon}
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
            >{`Order No: ${order?.orderMetaData?.refOrderNumber ?? '<Not Available>'}`}</div>
            <div
              className="comms-font-size-semi-regular thread-orders-items-font"
              style={{
                ...theme.fontConfig.regular,
                color: '#595959',
              }}
            >{`${moment(order.documentDate).format('Do MMM')} • SKU's: ${order?.skucount}`}</div>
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
              {getFormattedAmount(Number(order?.totalWithTax))}
            </div>
            <OrderStatusTags
              orderStatus={getStatus(order.status)}
              inList={true}
              fontSize={12}
              isBold={true}
            />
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

export const formatTime = (inputDateString: string) => {
  const inputDate = new Date(inputDateString);
  const formattedTime = inputDate.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return formattedTime;
};

export const ThreadOrders: React.FC<ThreadOrdersProps> = ({ goBack }) => {
  const [fetch, response] = useListOrdersMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const { theme } = React.useContext(ThemeContext);
  const [ordersData, setOrdersData] = React.useState<any>();
  const channel = useAppSelector(getCurrentChannel);

  useEffect(() => {
    if (channel?.customerId) {
      fetch(getOrderListPyload(selectedPrincipal, channel));
    }
  }, [channel?.id]);

  useEffect(() => {
    if (response?.data?.order) {
      const data_ = response?.data?.order;
      const data = [...data_]
        ?.sort(
          (a, b) =>
            new Date(b.documentDate).getTime() -
              new Date(a.documentDate).getTime() ||
            parseInt(b.documentDate.slice(-3)) -
              parseInt(a.documentDate.slice(-3))
        )
        .map((c) => ({
          ...c,
          date: moment(new Date(c?.documentDate))
            .format('Do MMM, YYYY')
            ?.toUpperCase(),
          time: formatTime(c?.documentDate),
        }));

      const groupedOrderData = data.reduce((acc: any, current) => {
        const date = current.date;
        if (!acc[date]) {
          acc[date] = [];
        }
        acc[date].push(current);
        return acc;
      }, {});
      setOrdersData(groupedOrderData);
    }
  }, [response]);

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
            Orders
          </div>
        </div>
      </div>

      <div className="thread-orders-items-list-container">
        {response?.isLoading ? (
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
        ) : response?.data?.order?.length === 0 ? (
          <div style={{ height: '95vh', ...globalStyles.displayFlex }}>
            <EmptyView
              image={COMMS_SVGS.EmptyTable}
              header={'Sorry, we couldn’t find any Orders'}
              subHeader={''}
            />
          </div>
        ) : (
          !_.isUndefined(ordersData) &&
          Object.keys(ordersData)?.map((x) => (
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
                {ordersData?.[x]?.map((order: OrderData, index: number) => {
                  const isShowhr =
                    ordersData?.[x]?.length - 1 === index ? false : true;
                  return getThreadOrderItem(
                    order,
                    theme,
                    'auto',
                    1,
                    isShowhr,
                    48,
                    SelectedTabEnum.ORDERS,
                    true
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
