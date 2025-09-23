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
import { camelCase, kebabCase, startCase } from 'lodash';
import { SHARED_SVGS, Spinner } from '@zonofi/shared';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { AssignedTeamMembersModal } from '../assign-team-members-modal/assigned-team-members-modal';
import { findTagType, StatusDisplayMap } from '../../helpers';
import { TagsIcon } from '../constants';
import { useAssignTeamMember, useUpdateStatus } from '../hooks';
import { ConversationModalState, ModalContentItemData } from '../types';
import { ToastMessageProps } from '@zonofi/zo-components';
import { CreateConversationTagsModal } from '../create-convresation-tags-modal/create-conversation-tags-modal';

interface ConversationSummaryProps {
  onAssignTeamMember: () => void;
  updateConversations?: (val: ConversationData) => void;
  modalState?: ConversationModalState;
  setToast: React.Dispatch<React.SetStateAction<ToastMessageProps>>;
  loading?: boolean;
  setLoading?: (val: boolean) => void;
  updateConversationTags?: (
    tagsMap: Record<string, string>,
    tags: string[]
  ) => void;
  createNewTag?: (tag: string) => void;
  removeCurrentTag?: (tag: string) => void;
}

export const ConversationSummary: React.FC<ConversationSummaryProps> = ({
  onAssignTeamMember,
  updateConversations = () => {},
  modalState = {} as ConversationModalState,
  setToast,
  loading = false,
  setLoading = () => {},
  updateConversationTags = () => {},
  createNewTag = () => {},
  removeCurrentTag = () => {},
}) => {
  const statusMap = useAppSelector(getConversationStatusMap);

  const currentConversation = useAppSelector(
    getCurrentConversation
  ) as ConversationData;

  const {
    lastMessage,
    status,
    metadata: { assignedTo = [], tags = [] },
    summary,
    conversationId,
  } = currentConversation ?? ({} as ConversationData);

  const { onUpdateAssignee } = useAssignTeamMember({
    updateConversations,
    modalState,
    setToast,
    setLoading,
  });

  const { statusData, onUpdateStatus } = useUpdateStatus({
    updateConversations: (item: ConversationData) => {
      updateConversations(item);
    },
  });

  const statuses: ModalContentItemData[] = useMemo(
    () =>
      statusData.map(({ title, image }) => ({
        title,
        icon: <img src={image} alt={title} />,
        onPress: () => {
          onUpdateStatus({ conversationId, status: title });
        },
        isSelected: title === status,
      })),
    [status, conversationId]
  );

  const [expanded, setExpanded] = useState<boolean>(false);
  const [changeStatusDropdownOpen, setChangeStatusDropdownOpen] =
    useState<boolean>(false);
  const [showAddTagsModal, setShowAddTagsModal] = useState<boolean>(false);
  const [showTagsModal, setShowTagsModal] = useState<boolean>(false);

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

  const statusClassName = kebabCase(status)?.toLowerCase();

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
        <div
          className="conversation-summary-top-tags"
          onMouseEnter={() => {
            setShowTagsModal(true);
          }}
          onMouseLeave={() => {
            setShowTagsModal(false);
          }}
        >
          <div className="conversation-summary-add-tags-container">
            <div
              className="conversation-summary-add-tags-btn"
              onClick={() => {
                setShowAddTagsModal(true);
              }}
            >
              <SHARED_SVGS.AddCircleUnfilled
                width={9}
                height={9}
                color="#ffffff"
              />
            </div>
            {showAddTagsModal && (
              <CreateConversationTagsModal
                onClose={() => {
                  setShowAddTagsModal(false);
                }}
                onCreate={(tag: string) => {
                  createNewTag(tag);
                }}
              />
            )}
          </div>
          {tags.map((x, idx) => {
            const tagKey = findTagType(x);
            return (
              <div
                key={idx}
                className={`conversation-summary-tags conversation-tags-${tagKey} primary-font-semibold seller-font-size-small`}
              >
                {TagsIcon[tagKey]} {startCase(camelCase(x))}
                <SHARED_SVGS.CloseIconNewComp
                  width={12}
                  height={12}
                  className={`conversation-tags-${tagKey} same-background`}
                  onClick={() => {
                    removeCurrentTag(x);
                  }}
                />
              </div>
            );
          })}
          {showTagsModal && (
            <div className="conversation-tags-modal">
              {tags?.map((x, idx) => {
                const tagKey = findTagType(x);
                return (
                  <span className="conversation-tags-modal-each">
                    <span
                      key={`key-${idx}`}
                      className={`conversation-tags-${tagKey} primary-font-semibold seller-font-size-small`}
                    >
                      {TagsIcon[tagKey]} {startCase(camelCase(x))}
                    </span>
                  </span>
                );
              })}
              <span
                className="conversation-tags-modal-each"
                onClick={() => {
                  setShowTagsModal(false);
                  setShowAddTagsModal(true);
                }}
              >
                <span className="conversation-tags-modal-each-add primary-font-size-regular">
                  <SHARED_SVGS.AddCircleUnfilled
                    width={9}
                    height={9}
                    color="#ffffff"
                  />
                  Create New Tag
                </span>
              </span>
            </div>
          )}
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
          {StatusDisplayMap[status]}
          {changeStatusDropdownOpen ? (
            <ExpandLess className={`${statusClassName}`} />
          ) : (
            <ExpandMore className={`${statusClassName}`} />
          )}
          {changeStatusDropdownOpen && (
            <React.Fragment>
              <div className="conversation-summary-status-dropdown-container">
                <span className="conversation-summary-status-dropdown-container-header primary-font-regular seller-font-size-regular">
                  Change Status
                </span>
                {statuses?.map((status) => {
                  const statusClassName = kebabCase(
                    status?.title
                  )?.toLowerCase();
                  console.log('statusClassName', statusClassName);
                  return (
                    <div
                      key={status?.id}
                      className={`conversation-summary-status-dropdown-container-item ${
                        status?.isSelected ? 'selected' : ''
                      }`}
                      onClick={() => {
                        !status?.isSelected && status?.onPress();
                      }}
                    >
                      <div
                        className={`status-details ${statusClassName} conversation-summary-status-dropdown-container-item-block primary-font-regular seller-font-size-medium`}
                      >
                        <div className={`marker ${statusClassName}`} />
                        {StatusDisplayMap[status?.title]}
                      </div>
                      {status?.isSelected && (
                        <SHARED_SVGS.CheckComp width={20} height={20} />
                      )}
                    </div>
                  );
                })}
              </div>
              <div
                className="conversation-summary-status-dropdown-backdrop"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setChangeStatusDropdownOpen(false);
                }}
              />
            </React.Fragment>
          )}
        </div>{' '}
        {assignedTo.length === 0 ? (
          <div
            className="conversation-summary-assignee-btn"
            onClick={() => {
              onAssignTeamMember();
            }}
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
        ) : loading ? (
          <Spinner color="#32A7E8" size="small" />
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
            conversationId={conversationId}
            onDeleteTeamMember={onUpdateAssignee}
            onAssignTeamMembers={onAssignTeamMember}
            onClose={() => setExpanded(false)}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
};
