import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './grow-dashboard-customer-conversation.scss';
import { TagsIcon } from './constants';
import { camelCase, kebabCase, startCase } from 'lodash';
import { titleTruncate } from '@zonofi/common';
import { findTagType, StatusDisplayMap, timeAgo } from '../helpers';
import Popup from 'reactjs-popup';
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
              <SHARED_SVGS.UserFilledComponent
                color="#249F6C"
                width={12}
                height={12}
              />
              {`${titleTruncate(assignedTo?.[0]?.teamMemberName, 20)}`}
              {assignedTo.length > 1 && (
                <Popup
                  trigger={
                    <span className="primary-font-regular">
                      {`+ ${assignedTo.length - 1}`}
                    </span>
                  }
                  on={['hover']}
                  closeOnEscape
                  arrow={false}
                  position="bottom left"
                >
                  <div className="grow-customer-more-chip-users">
                    {assignedTo.slice(1).map((x, idx) => {
                      return (
                        <div
                          className="grow-customer-more-chip-user primary-font-regular seller-font-size-small"
                          key={idx}
                        >
                          <SHARED_SVGS.UserFilledComponent color="#249F6C" />
                          {titleTruncate(x?.teamMemberName, 20)}
                        </div>
                      );
                    })}
                  </div>
                </Popup>
              )}
            </div>
          )}
        </div>
        {tags?.length > 0 && (
          <div className="grow-dashboard-customer-conversation-right-bottom">
            {tags.slice(0, 2).map((x, idx) => {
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
            {tags.length > 2 && (
              <Popup
                trigger={
                  <span className="grow-customer-more-chip primary-font-regular seller-font-size-small">
                    {`+ ${tags.length - 2}`}
                  </span>
                }
                on={['hover']}
                closeOnEscape
                arrow={false}
                position="bottom left"
                className="grow-customer-more-chip-tags"
              >
                {tags.slice(2).map((x, idx) => {
                  const tagKey = findTagType(x);
                  return (
                    <div className={`grow-customer-more-chip-tag`} key={idx}>
                      <div
                        className={`conversation-tags-${tagKey} primary-font-regular seller-font-size-small`}
                      >
                        {TagsIcon[tagKey]} {startCase(camelCase(x))}
                      </div>
                    </div>
                  );
                })}
              </Popup>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
