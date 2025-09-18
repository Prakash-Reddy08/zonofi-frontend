import React, { useCallback, useMemo, useState } from 'react';
import './conversation-summary.scss';
import {
  ConversationData,
  ConversationStatusAssigned,
  ConversationStatusGroup,
  getConversationStatusMap,
  getCurrentConversation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';
import { SHARED_SVGS } from '@zonofi/shared';
import { GetStatus } from '../../components';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { AssignedTeamMembersModal } from '../assign-team-members-modal/assigned-team-members-modal';
import { findTagType, StatusClassMap } from '../../helpers';
import { TagsIcon } from '../constants';
import { useUpdateStatus } from '../hooks';
import { ModalContentItemData } from '../types';

interface ConversationSummaryProps {
  onAssignTeamMember: () => void;
  updateConversations?: (val: ConversationData) => void;
  findStatusCategory?: (status: string) => ConversationStatusGroup;
}

export const ConversationSummary: React.FC<ConversationSummaryProps> = ({
  onAssignTeamMember,
  updateConversations = () => {},
}) => {
  const currentConversation = useAppSelector(getCurrentConversation);
  const {
    lastMessage,
    status,
    metadata: { assignedTo = [], tags = [] },
    summary,
    conversationId,
  } = currentConversation ?? ({} as ConversationData);

  console.log('status current : ', status);

  const { statusData, onUpdateStatus } = useUpdateStatus({
    updateConversations: (item: ConversationData) => {
      updateConversations(item);
    },
  });

  const statuses: ModalContentItemData[] = useMemo(
    () =>
      statusData
        .map(({ title, image }) => ({
          title,
          icon: <img src={image} alt={title} />,
          onPress: () => {
            onUpdateStatus({ conversationId, status: title });
          },
          isSelected: title === status,
        }))
        ?.filter((status) => !status?.isSelected),
    [status, conversationId]
  );

  const [expanded, setExpanded] = useState<boolean>(false);
  const [changeStatusDropdownOpen, setChangeStatusDropdownOpen] =
    useState<boolean>(false);

  const statusMap = useAppSelector(getConversationStatusMap);

  const findStatusCategory = useCallback(
    (status: string): ConversationStatusGroup | ConversationStatusAssigned => {
      return (Object.entries(statusMap).find(([_, values]) =>
        values.includes(status)
      )?.[0] ?? ConversationStatusGroup.OPEN) as
        | ConversationStatusGroup
        | ConversationStatusAssigned;
    },
    [statusMap]
  );
  const statusClassName = StatusClassMap[findStatusCategory(status)];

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
        <div
          className={`status-details same-background ${statusClassName} primary-font-semibold conversation-summary-status-dropdown seller-font-size-small`}
          onClick={() => {
            setChangeStatusDropdownOpen((prev) => !prev);
          }}
        >
          <div className={`marker ${statusClassName}`} />
          {startCase(status)}
          {changeStatusDropdownOpen ? (
            <ExpandLess className={`${statusClassName}`} />
          ) : (
            <ExpandMore className={`${statusClassName}`} />
          )}
          {changeStatusDropdownOpen && (
            <React.Fragment>
              <div className="conversation-summary-status-dropdown-container">
                {statuses?.map((status) => {
                  const statusClassName =
                    StatusClassMap[findStatusCategory(status?.title)];
                  return (
                    <div
                      key={status?.id}
                      className={`status-details ${statusClassName} conversation-summary-status-dropdown-container-item primary-font-regular seller-font-size-medium`}
                      onClick={() => {
                        status?.onPress();
                      }}
                    >
                      <div className={`marker ${statusClassName}`} />
                      {startCase(status?.title)}
                    </div>
                  );
                })}
              </div>
              <div
                className="conversation-summary-status-dropdown-backdrop"
                onClick={() => {
                  setChangeStatusDropdownOpen(false);
                }}
              />
            </React.Fragment>
          )}
        </div>{' '}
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
              {assignedTo.map(({ teamMemberName }) => teamMemberName)?.[0]}
              {assignedTo?.slice(1)?.length > 0 &&
                `,+${assignedTo?.slice(1)?.length}`}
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
