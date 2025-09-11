import { CustomerGroupConversations } from '@zonofi/seller-rtk-store';
import React from 'react';
import { GrowDashboardCustomerConversation } from '../grow-dashboard-customer-conversation/grow-dashboard-customer-conversation';
import { SHARED_SVGS } from '@zonofi/shared';

interface GrowCustomerDetailsConversationsListProps {
  data: CustomerGroupConversations['data'];
  showFilters?: boolean;
  setShowCustomerConversations?: (val: boolean) => void;
  setConversationId?: (val: string) => void;
}
export const GrowCustomerDetailsConversationsList: React.FC<
  GrowCustomerDetailsConversationsListProps
> = ({
  data,
  showFilters,
  setShowCustomerConversations = () => {},
  setConversationId = () => {},
}) => {
  return (
    <div className="grow-customer-details-container">
      <div className="grow-customer-details-conversations">
        {showFilters && (
          <div className="grow-customer-details-conversations-filters">
            <div className="grow-customer-details-conversations-filters-item primary-font-regular">
              All
            </div>
            <div className="grow-customer-details-conversations-filters-item primary-font-regular">
              Open
            </div>
          </div>
        )}
        {data?.map((item, index) => {
          return (
            <div
              key={index}
              className="grow-customer-details-conversations-item"
              onClick={() => {
                setShowCustomerConversations(true);
                setConversationId('afe6040d-d1d2-4483-9a6f-b5efb377eab2');
              }}
            >
              <GrowDashboardCustomerConversation
                gist={item?.lastMessage || ''}
                status={item?.metadata?.status || ''}
                tags={item?.metadata?.tags || []}
                assignedTo={item?.metadata?.assignedTo || []}
                lastMessagedAt={item?.lastMessageAt || ''}
              />
              <img src={SHARED_SVGS.ArrowRightGrey} alt="" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
