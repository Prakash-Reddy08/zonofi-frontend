import React from 'react';
import { SwipeableCard } from '../../components';
import './conversation-card.scss';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { ConversationData } from '@zonofi/zono-money-store';
import { formatRelativeTime } from '@zonofi/common/functions/datetime-operations';
import { SVGS } from '../../assets';

interface ConversationCardProps {}

export const ConversationCard: React.FC<ConversationData> = ({
  customerName = '',
  lastMessage,
  status,
  lastMessageAt,
}) => {
  return (
    <SwipeableCard
      swipeableClassName="conversation-card-swipeable font-regular"
      className="conversation-card-container font-regular"
    >
      <div className="conversation-card">
        <div className="conversation-metadata font-semibold">
          <div className="conversation-status">{status}</div>
          <div className="conversation-time">
            <img src={SVGS.Clock} alt="clock" height={16} width={16} />
            {formatRelativeTime(new Date(lastMessageAt))}
          </div>
        </div>
        <div className="conversation-customer">
          <div className="conversation-customer-details font-semibold">
            {customerName}
            {/* <div className={`classification-tag new`}>
              New
              <KeyboardArrowDownIcon fontSize="small" />
            </div> */}
          </div>
          <div className="conversation-customer-last-message font-regular">
            {lastMessage}
          </div>
        </div>
        <div></div>
      </div>
    </SwipeableCard>
  );
};
