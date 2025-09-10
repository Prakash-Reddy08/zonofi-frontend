import React from 'react';
import { Chips, SHARED_SVGS } from '@zonofi/shared';
import './grow-dashboard-customer-conversation.scss';
import moment from 'moment';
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

  const getStatus = () => {
    if (status === 'Open') {
      if (isAssigned) {
        return 'Assigned';
      }
      return 'Open';
    } else if (status === 'Close') {
      return 'Closed';
    } else {
      return 'In Progress';
    }
  };

  return (
    <div className="grow-dashboard-customer-conversation">
      <img src={SHARED_SVGS.ChatGrey} alt="" width={16} />
      <div className="grow-dashboard-customer-conversation-right">
        <div className="grow-dashboard-customer-conversation-right-top primary-font-regular">
          {gist ||
            'lorem ipsum dolor sit amet  asdkjfsklda flkasdjf sdjfkljklj'}
        </div>
        <div className="grow-dashboard-customer-conversation-right-middle primary-font-regular seller-font-size-small">
          <div className="grow-dashboard-customer-conversation-right-middle-item">
            <img src={SHARED_SVGS.ClockIcon} alt="issue raised at icon" />
            <span className="grow-dashboard-customer-conversation-right-middle-item-time">
              {getTimeFromRaisedAt()}
            </span>
          </div>
          <div className="grow-dashboard-customer-conversation-right-middle-item">
            <div
              className={`grow-dashboard-customer-conversation-right-middle-item-status-icon ${
                status === 'Open'
                  ? isAssigned
                    ? 'assigned'
                    : 'open'
                  : 'closed'
              }`}
            />
            <span
              className={`grow-dashboard-customer-conversation-right-middle-item-status-text-${
                status === 'Open'
                  ? isAssigned
                    ? 'assigned'
                    : 'open'
                  : status === 'Close'
                  ? 'closed'
                  : 'in-progress'
              }`}
            >
              {getStatus()}
            </span>
          </div>
          {status !== 'Close' && (
            <div className="grow-dashboard-customer-conversation-right-middle-item">
              <img
                src={SHARED_SVGS.RaisedByPerson}
                alt="issue raised at icon"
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
