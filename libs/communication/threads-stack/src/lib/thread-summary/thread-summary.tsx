import {
  ChannelDetails,
  ChannelTypeEnum,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetCustomerInvoicesMutation,
  useLazyGetCustomerListSearchQuery,
  useLazyGetInvoiceListQuery,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, globalStyles, titleTruncate } from '@zonofi/shared';
import moment from 'moment';
import { Avatar } from '@zonofi/communication-chats-stack';
import React, { useEffect } from 'react';
import { getOrderListPyload } from '../thread-orders/thread-orders';
import { getInvoicePayload } from '../thread-invoices/thread-invoices';


interface ThreadPaymentProps {
  channel: ChannelDetails;
}

export const ThreadSummary: React.FC<ThreadPaymentProps> = ({ channel }) => {
  const { theme } = React.useContext(ThemeContext);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchSummary, summaryResponse] = useGetCustomerInvoicesMutation();
  const [fetchCustomer, customerResponse] = useLazyGetCustomerListSearchQuery();
  const [fetchLatestOrders, latestOrdersResponse] = useListOrdersMutation();
  const [fetchLatestInvoices, latestInvoicesResponse] =
    useLazyGetInvoiceListQuery(); 

  const title = titleTruncate(channel?.channelName ?? '', 50);

  // const workspaceId = useAppSelector(getWorkspaceId);
  useEffect(() => {
    const ledgerSummaryData = {
      startDate: moment(new Date(moment().subtract(365, 'days').format()))
        .format()
        .toString(),
      endDate: moment(new Date(moment().format())).format().toString(),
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
  }, []);


  return (
    <div style={globalStyles.flexColumn}>
      <div className="pn-header">
        <div className="pn-header__left">
          <Avatar
            size="small"
            title={title}
            id={channel?.id}
            emoji={channel?.emojiId}
          />
          <div>
            <div
              style={theme.fontConfig.semiBold}
              className="pn-header__left__text comms-font-size-regular"
            >
              {title}
            </div>
            <div
              style={theme.fontConfig.regular}
              className="comms-font-size-regular"
            >
              {'Malakpet, Hyderabad'}
            </div>
          </div>
          <div className='thread-summarty-top-container'>
          {/* <SummaryCard
                heading={x?.heading}
                value={x?.value?.toString()}
                color={x?.color ?? theme.text.primary}
              /> */}
          </div>
        </div>
      </div>
    </div>
  );
};
