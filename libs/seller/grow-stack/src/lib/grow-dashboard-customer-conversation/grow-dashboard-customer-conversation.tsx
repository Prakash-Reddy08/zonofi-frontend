import React from 'react';
import { Chips, SHARED_SVGS } from '@zonofi/shared';
import './grow-dashboard-customer-conversation.scss';
import moment from 'moment';
import { getStatus } from '../grow-customer-conversations/helpers';
import { GetStatus } from '../components';
import { ArrowRight } from '@mui/icons-material';
interface GrowDashboardCustomerConversationProps {
  gist: string;
  status: string;
  tags: string[];
  createdAt?: string;
  customerName?: string;
  isAssigned?: boolean;
}
export const GrowDashboardCustomerConversation: React.FC<
  GrowDashboardCustomerConversationProps
> = ({
  gist,
  status,
  tags,
  createdAt = '',
  customerName = '',
  isAssigned = false,
}) => {
  const getTimeFromRaisedAt = () => {
    const date = moment(new Date(createdAt).toISOString());
    const currentDate = moment(new Date().toISOString());
    const currentHrs = currentDate.hour();
    const currentMin = currentDate.minute();
    const currentSec = currentDate.second();
    const dateHrs = date.hour();
    const dateMin = date.minute();
    const dateSec = date.second();
    const diffHrs = currentHrs - dateHrs;
    const diffMin = currentMin - dateMin;
    const diffSec = currentSec - dateSec;
    if (diffHrs > 0) {
      return `${diffHrs}h`;
    } else if (diffMin > 0) {
      return `${diffMin}m`;
    } else {
      return `${diffSec}s`;
    }
  };

  return (
    <div className="grow-dashboard-customer-conversation">
      <img src={SHARED_SVGS.ChatGrey} alt="" width={20} height={20} />
      <div className="grow-dashboard-customer-conversation-right">
        <div className="grow-dashboard-customer-conversation-right-top primary-font-regular seller-font-size-regular">
          {gist || 'NA'}
        </div>
        <div className="grow-dashboard-customer-conversation-right-middle primary-font-regular">
          <div className="grow-dashboard-customer-conversation-right-middle-item">
            <img src={SHARED_SVGS.ClockIcon} alt="issue raised at icon" />
            <span className="grow-dashboard-customer-conversation-right-middle-item-time seller-font-size-small">
              {getTimeFromRaisedAt()}
            </span>
          </div>
          <GetStatus status={status} isAssigned={isAssigned} />
          {status !== 'Close' && (
            <div className="grow-dashboard-customer-conversation-right-middle-item">
              <img
                src={SHARED_SVGS.RaisedByPerson}
                alt="issue raised at icon"
                width={12}
                height={12}
              />
              <span className="grow-dashboard-customer-conversation-right-middle-item-assignedBy-text">
                {customerName}
              </span>
            </div>
          )}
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
