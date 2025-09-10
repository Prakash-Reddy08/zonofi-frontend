import React, { useCallback, useState } from 'react';
import './grow-customer-details-conversations-list.scss';
import {
  ConversationData,
  dispatch,
  getWorkspaceId,
  updateChannel,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/seller-rtk-store';
import { GrowDashboardCustomerConversation } from '../grow-dashboard-customer-conversation/grow-dashboard-customer-conversation';
import { SHARED_SVGS } from '@zonofi/shared';
import { ZoSpinner } from '@zonofi/zo-components';

interface GrowCustomerDetailsConversationsListProps {
  data: ConversationData[];
  setShowCustomerConversations?: (val: boolean) => void;
  setConversationId?: (val: string) => void;
  onScroll?: () => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement>;
  loadMoreData?: () => void;
  hasMoreData?: boolean;
  isLoading?: boolean;
}
export const GrowCustomerDetailsConversationsList: React.FC<
  GrowCustomerDetailsConversationsListProps
> = ({
  data,
  setShowCustomerConversations = () => {},
  setConversationId = () => {},
  onScroll = () => {},
  lastItemRef = null,
  loadMoreData = () => {},
  hasMoreData = false,
  isLoading = false,
}) => {
  const [channelDetailsApi] = useLazyGetChannelDetailsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);

  const handleChannelUpdate = (customerId: string) => {
    if (customerId && workspaceId) {
      const payload = {
        workspaceId,
        sellerWorkspaceId: workspaceId,
        customerId,
        channelType: 'C',
      };
      channelDetailsApi(payload)?.then((res) => {
        if (res?.data) {
          console.log('channelId : ', res?.data?.id);
          dispatch(updateChannel(res.data));
        }
      });
    }
  };

  console.log('data : ', data);

  return (
    <div
      className={`grow-customer-details-conversations ${
        data?.length === 0 ? 'empty' : ''
      }`}
    >
      <div className="grow-customer-details-conversations-container">
        {/* {showFilters && (
          <div className="grow-customer-details-conversations-filters">
            <div className="grow-customer-details-conversations-filters-item primary-font-regular">
              All
            </div>
            <div className="grow-customer-details-conversations-filters-item primary-font-regular">
              Open
            </div>
          </div>
        )} */}
        {data?.map((item, index, arr) => {
          return (
            <>
              <div
                key={index}
                className="grow-customer-details-conversations-container-item"
                onClick={() => {
                  handleChannelUpdate(item?.customerId || '');
                  setShowCustomerConversations(true);
                  setConversationId(item?.conversationId || '');
                  dispatch(updateCurrentConversation(item));
                }}
              >
                <GrowDashboardCustomerConversation
                  gist={item?.summary || ''}
                  createdAt={item?.createdAt || ''}
                  customerName={item?.customerName || ''}
                  status={item?.status || ''}
                  tags={item?.metadata?.tags || []}
                  isAssigned={item?.isAssigned}
                />
                <img src={SHARED_SVGS.ArrowRightGrey} alt="" />
              </div>
              {arr?.length - 1 !== index && (
                <div
                  key={index}
                  className="grow-customer-details-conversations-container-divider"
                />
              )}
            </>
          );
        })}
        {isLoading ? (
          <ZoSpinner size="small" />
        ) : hasMoreData ? (
          <button
            type="button"
            onClick={loadMoreData}
            className="load-more-button seller-font-size-regular primary-font-semibold"
          >
            Load More
          </button>
        ) : null}
      </div>
    </div>
  );
};
