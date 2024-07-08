import {
  AppId,
  ChannelDetails,
  CustomerData,
  ListOrderRequest,
  OrderData,
  OrderImportSourceEnum,
  OrderMessage,
  OrderStatusEnum,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { TailSpin } from 'react-loader-spinner';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect } from 'react';
import { OrderCard } from '@zonofi/communication-chats-stack';
import _ from 'lodash';
import './styles.scss';

interface ThreadOrdersProps {
  customerData: CustomerData;
  channel: ChannelDetails;
  goBack: () => void;
}

export const ThreadOrders: React.FC<ThreadOrdersProps> = ({
  customerData,
  channel,
  goBack,
}) => {
  const [fetch, response] = useListOrdersMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const { theme } = React.useContext(ThemeContext);
  const [ordersData, setOrdersData] = React.useState<any>();
  useEffect(() => {
    const params: ListOrderRequest = {
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
      },
      body: {
        workspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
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

    fetch(params);
  }, []);

  const formatTime = (inputDateString: string) => {
    const inputDate = new Date(inputDateString);
    const formattedTime = inputDate.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    return formattedTime;
  };

  useEffect(() => {
    if (response?.data?.order) {
    
      const data = response?.data?.order
        ?.sort(
          (a, b) =>
            new Date(b.documentDate).getTime() - new Date(a.documentDate).getTime() ||
            parseInt(b.documentDate.slice(-3)) - parseInt(a.documentDate.slice(-3))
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

      console.log('groupedOrderData', groupedOrderData);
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
              style={{ marginLeft: 16, marginRight: 16, marginTop: 6 }}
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
        ) : (
          !_.isUndefined(ordersData) &&
          Object.keys(ordersData)?.map((x) => (
            <div
              style={{ ...globalStyles.flexRow, ...globalStyles.flexColumn }}
            >
              <p
                style={theme.fontConfig.semiBold}
                className="comms-font-size-semiBold thread-order-time-stamp-text"
              >
                {x ?? ''}
              </p>
                    <ul  className='thread-orders-items-ul'>
              {ordersData?.[x]?.map((order: OrderData) => (
                 <li className='thread-orders-items-ul-item'>
                     
                 </li>
                  // {/* <OrderCard
                  //   data={y as OrderMessage}
                  //   isOwn={false}
                  //   isReply={false}
                  // /> */}

              ))}
          </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
