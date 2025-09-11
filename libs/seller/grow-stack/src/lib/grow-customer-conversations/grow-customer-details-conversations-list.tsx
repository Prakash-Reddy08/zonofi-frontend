import React from 'react';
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
import { ChipFilters, EmptyConversation, ListSkeleton } from '../components';
import { ChipFilterSection } from './types';

interface GrowCustomerDetailsConversationsListProps {
  data: ConversationData[];
  setShowCustomerConversations?: (val: boolean) => void;
  setConversationId?: (val: string) => void;
  loadMoreData?: () => void;
  hasMoreData?: boolean;
  isLoading?: boolean;
  chips?: ChipFilterSection[];
  showFilters?: boolean;
}
export const GrowCustomerDetailsConversationsList: React.FC<
  GrowCustomerDetailsConversationsListProps
> = ({
  data,
  chips = [] as ChipFilterSection[],
  setShowCustomerConversations = () => {},
  setConversationId = () => {},
  loadMoreData = () => {},
  hasMoreData = false,
  isLoading = false,
  showFilters = false,
}) => {
  console.log('data from conversation list : ', data);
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
        {showFilters && <ChipFilters sections={chips} />}
        {data?.length > 0 ? (
          data?.map((item, index, arr) => {
            return (
              <>
                <div
                  key={item?.conversationId}
                  className="grow-customer-details-conversations-container-item"
                  onClick={() => {
                    dispatch(updateCurrentConversation(item));
                    setConversationId(item?.conversationId || '');
                    handleChannelUpdate(item?.customerId || '');
                    setShowCustomerConversations(true);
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
                    key={item?.conversationId}
                    className="grow-customer-details-conversations-container-divider"
                  />
                )}
              </>
            );
          })
        ) : (
          <EmptyConversation />
        )}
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
