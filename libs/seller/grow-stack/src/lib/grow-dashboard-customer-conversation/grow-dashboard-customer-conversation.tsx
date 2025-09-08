import { CustomerGroupConversations } from '@zonofi/seller-rtk-store';
import { Chips, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './grow-dashboard-customer-conversation.scss';
interface GrowDashboardCustomerConversationProps {
  data: CustomerGroupConversations;
}
export const GrowDashboardCustomerConversation: React.FC<
  GrowDashboardCustomerConversationProps
> = ({ data }) => {
  return (
    <div className="grow-dashboard-customer-conversation">
      <img src={SHARED_SVGS.ChatGrey} alt="" />
      <div className="grow-dashboard-customer-conversation-right">
        <div className="grow-dashboard-customer-conversation-right-top primary-font-regular">
          {data?.summary ||
            'lorem ipsum dolor sit amet  asdkjfsklda flkasdjf sdjfkljklj'}
        </div>
        <div className="grow-dashboard-customer-conversation-right-middle">
          {data?.status}
        </div>
        <div className="grow-dashboard-customer-conversation-right-bottom">
          <Chips
            tags={data?.metadata?.tags?.map((tag) => ({
              text: tag,
            }))}
          />
        </div>
      </div>
    </div>
  );
};
