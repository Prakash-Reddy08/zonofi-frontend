import React, { useState } from 'react';
import './conversation-summary.scss';
import {
  ConversationData,
  ConversationStatusGroup,
  getCurrentConversation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';
import { SHARED_SVGS } from '@zonofi/shared';
import { GetStatus } from '../../components';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { AssignedTeamMembersModal } from '../assign-team-members-modal/assigned-team-members-modal';
import { findTagType } from '../../helpers';
import { TagsIcon } from '../constants';

interface ConversationSummaryProps extends ConversationData {
  onAssignTeamMember: () => void;
  findStatusCategory: (status: string) => ConversationStatusGroup;
}

export const ConversationSummary: React.FC<ConversationSummaryProps> = ({
  onAssignTeamMember,
  findStatusCategory,
}) => {
  const [expanded, setExpanded] = useState<boolean>(false);
  const currentConversation = useAppSelector(getCurrentConversation);
  const {
    lastMessage,
    isAssigned,
    status,
    metadata: { assignedTo = [], tags = [] },
    summary,
  } = currentConversation ?? ({} as ConversationData);
  return (
    <div className="conversation-summary primary-font-semibold">
      <div className="conversation-summary-top">
        <div className="conversation-summary-top-summary primary-font-semibold">
          {summary && summary?.length > 0
            ? summary
            : lastMessage && lastMessage?.length > 0
            ? lastMessage
            : ''}
        </div>
        <div className="conversation-summary-top-tags">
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
      </div>
      {((summary && summary?.length > 0) ||
        (lastMessage && lastMessage?.length > 0)) && (
        <div className="conversation-summary-divider" />
      )}
      <div className="conversation-summary-assignee">
        <GetStatus status={status} isAssigned={isAssigned} />
        {assignedTo.length === 0 ? (
          <div
            className="conversation-summary-assignee-btn"
            onClick={() => setExpanded((prev) => !prev)}
          >
            <img
              src={SHARED_SVGS.AssignTeamMemberBtn}
              width={20}
              height={20}
              alt="add team member btn"
            />
            <span className="primary-font-semibold seller-font-size-small">
              Assign Team Member
            </span>
          </div>
        ) : (
          <div
            className="conversation-summary-assignee-btn green"
            onClick={() => setExpanded((prev) => !prev)}
          >
            <img src={SHARED_SVGS.TeamMembers} alt="team memmbers icon" />
            <span className="conversation-summary-assignee-names primary-font-regular seller-font-size-small">
              {assignedTo
                .map(({ teamMemberName }) => teamMemberName)
                ?.slice(0, 2)
                .join(', ')}{' '}
              {assignedTo?.slice(2)?.length > 0 &&
                `+${assignedTo?.slice(2)?.length}`}
            </span>
            {expanded ? (
              <ExpandLess htmlColor="#249F6C" />
            ) : (
              <ExpandMore htmlColor="#249F6C" />
            )}
          </div>
        )}
        {expanded && (
          <AssignedTeamMembersModal
            assignedTeamMembers={assignedTo}
            onAssignTeamMembers={onAssignTeamMember}
            onClose={() => setExpanded(false)}
          />
        )}
      </div>
    </div>
  );
};
