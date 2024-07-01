import {
  AppId,
  ChannelDetails,
  CustomerData,
  ListOrderRequest,
  OrderImportSourceEnum,
  OrderMessage,
  OrderStatusEnum,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import moment from 'moment';
import React, { useEffect } from 'react';
import { OrderCard } from '@zonofi/communication-chats-stack';
import _ from 'lodash';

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
  const [ordersData, setOrdersData] = React.useState<OrderMessage[]>([]);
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
          customerIds: [customerData.inviteId ?? ''],
        },
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
      },
      dispatchFilters: false,
    };

    fetch(params);
  }, []);

  useEffect(() => {
    if (response?.data?.order) {
      const filteredList: OrderMessage[] = response?.data?.order?.map(
        (item) => ({
          status: item?.status as OrderStatusEnum,
          totalAmount: item?.totalWithTax,
          netAmount: item?.subTotalWithTax,
          orderId: item?.id,
          refOrderNumber: item?.orderMetaData?.refOrderNumber ?? '',
          cfaId: item?.fullFillmentLocationId,
          orderType: item?.poFile?.importSource as OrderImportSourceEnum,
          inviteId: item?.customerId ?? '',
          poFileId: item?.poFile.id,
          ownerDetails: {
            city: customerData?.city,
            contentType: '',
            firstName: customerData?.name ?? '',
            mobile: customerData?.mobile ?? '',
            lastName: '',
            id: customerData?.inviteId,
            userType: channel.type,
            address: customerData?.address,
            subtitle: '',
            profilePic: channel.ownerId ?? '',
            email: customerData?.email ?? '',
          },
          eventTimestamp: channel.latestMessageTimeToken ?? '',
          userDetails: {
            city: customerData?.city,
            contentType: '',
            firstName: customerData?.name ?? '',
            mobile: customerData?.mobile ?? '',
            lastName: '',
            id: customerData?.inviteId,
            userType: channel.type,
            address: customerData?.address,
            subtitle: '',
            profilePic: customerData?.profilePic,
            email: customerData?.email ?? '',
          },
          itemCount: item?.skucount,
          whatsappToken: '',
          poNumber: item?.poFile?.poNumber,
          whatsappPhoneNumberId: '',
          appId: AppId.order,
          erpOrderNumber: !_.isUndefined(item?.erpOrderNumber)
            ? item?.erpOrderNumber?.toString()
            : undefined,
          orderValue: !_.isUndefined(item?.total) ? Number(item?.total) : 0,
          suggestedOrderNumber: null,
          principalWorkspaceId: customerData?.sellerWorkspaceId,
          orderSaving: item?.id,
          generationType: '',
          orderDate: item?.documentDate,
          totalWithTax: !_.isUndefined(item?.totalWithTax)
            ? Number(item?.totalWithTax)
            : 0,
          tax: !_.isUndefined(item?.taxAmount) ? Number(item?.taxAmount) : 0,
          isModified: false,
        })
      );
      setOrdersData(filteredList);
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

      <div className="thread-orders-item-container">
        {ordersData?.map((data) => (
          <OrderCard
            data={data as OrderMessage}
            isOwn={false}
            isReply={false}
          />
        ))}
      </div>
    </div>
  );
};
