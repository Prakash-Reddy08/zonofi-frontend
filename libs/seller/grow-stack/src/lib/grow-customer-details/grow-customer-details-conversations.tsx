import { CustomerGroupConversations } from '@zonofi/seller-rtk-store';
import React from 'react';
import { GrowDashboardCustomerConversation } from '../grow-dashboard-customer-conversation/grow-dashboard-customer-conversation';
import { SHARED_SVGS } from '@zonofi/shared';

interface GrowCustomerDetailsConversationsProps {
  data: CustomerGroupConversations[];
  showFilters?: boolean;
}
export const GrowCustomerDetailsConversations: React.FC<
  GrowCustomerDetailsConversationsProps
> = ({ data, showFilters }) => {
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
            >
              <GrowDashboardCustomerConversation
                gist={item?.summary || ''}
                status={item?.status || ''}
                tags={item?.metadata?.tags || []}
              />
              <img src={SHARED_SVGS.ArrowRightGrey} alt="" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
