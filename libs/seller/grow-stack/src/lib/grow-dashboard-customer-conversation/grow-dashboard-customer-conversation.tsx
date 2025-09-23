import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './grow-dashboard-customer-conversation.scss';
import { TagsIcon } from './constants';
import { camelCase, kebabCase, startCase } from 'lodash';
import { titleTruncate } from '@zonofi/common';
import { findTagType, StatusDisplayMap, timeAgo } from '../helpers';
interface GrowDashboardCustomerConversationProps {
  gist: string;
  status: string;
  tags: string[];
  assignedTo: {
    teamMemberName: string;
    teamMemberId: string;
  }[];
  lastMessagedAt: string;
}

// Example:
console.log(timeAgo(Date.now() - 60 * 1000)); // "1m"
console.log(timeAgo(Date.now() - 2 * 24 * 60 * 60 * 1000)); // "2d"

export const GrowDashboardCustomerConversation: React.FC<
  GrowDashboardCustomerConversationProps
> = ({ gist, status, tags, assignedTo, lastMessagedAt }) => {
  const statusClassName = kebabCase(status).toLowerCase();
  return (
    <div className="grow-dashboard-customer-conversation">
      <img src={SHARED_SVGS.ChatGrey} alt="" width={20} height={20} />
      <div className="grow-dashboard-customer-conversation-right">
        <div className="grow-dashboard-customer-conversation-right-top primary-font-regular seller-font-size-regular">
          {startCase(gist) || 'NA'}
        </div>
        <div className="grow-dashboard-customer-conversation-right-middle">
          {lastMessagedAt && (
            <div className="last-messaged-at primary-font-semibold seller-font-size-small">
              <img src={SHARED_SVGS.ClockIconGrey} alt="" width={14} />
              {timeAgo(lastMessagedAt)}
            </div>
          )}
          <div
            className={`status-details ${kebabCase(
              status
            ).toLowerCase()} primary-font-semibold seller-font-size-small`}
          >
            <div className={`marker ${statusClassName}`} />
            {StatusDisplayMap[status]}
          </div>
          {assignedTo?.length > 0 && (
            <div className="assignee-details primary-font-semibold seller-font-size-small">
              <SHARED_SVGS.UserFilledComponent color="#249F6C" />
              {`${titleTruncate(assignedTo?.[0]?.teamMemberName, 20)}${
                assignedTo.length - 1 > 0 ? ` + ${assignedTo.length - 1}` : ''
              }`}
            </div>
          )}
        </div>
        {tags?.length > 0 && (
          <div className="grow-dashboard-customer-conversation-right-bottom">
            {tags.map((x, idx) => {
              const tagKey = findTagType(x);
              return (
                <div
                  className={`conversation-tags-${tagKey} primary-font-semibold seller-font-size-small`}
                  key={idx}
                >
                  {TagsIcon[tagKey]} {startCase(camelCase(x))}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
