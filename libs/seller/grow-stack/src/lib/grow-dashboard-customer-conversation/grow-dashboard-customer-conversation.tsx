import { CustomerGroupConversations } from '@zonofi/seller-rtk-store';
import { Chips, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './grow-dashboard-customer-conversation.scss';
interface GrowDashboardCustomerConversationProps {
  gist: string;
  status: string;
  tags: string[];
}
export const GrowDashboardCustomerConversation: React.FC<
  GrowDashboardCustomerConversationProps
> = ({ gist, status, tags }) => {
  return (
    <div className="grow-dashboard-customer-conversation">
      <img src={SHARED_SVGS.ChatGrey} alt="" width={16} />
      <div className="grow-dashboard-customer-conversation-right">
        <div className="grow-dashboard-customer-conversation-right-top primary-font-regular">
          {gist ||
            'lorem ipsum dolor sit amet  asdkjfsklda flkasdjf sdjfkljklj'}
        </div>
        <div className="grow-dashboard-customer-conversation-right-middle">
          {status}
        </div>
        <div className="grow-dashboard-customer-conversation-right-bottom">
          <Chips
            tags={tags?.map((tag) => ({
              text: tag,
            }))}
          />
        </div>
      </div>
    </div>
  );
};
