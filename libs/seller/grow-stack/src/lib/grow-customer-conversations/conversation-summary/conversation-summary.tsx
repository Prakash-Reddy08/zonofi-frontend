import React, { useMemo, useRef, useState } from 'react';
import './conversation-summary.scss';
import {
  ConversationData,
  getCurrentConversation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { camelCase, kebabCase, startCase } from 'lodash';
import { CustomSvg, SHARED_PNGS, SHARED_SVGS, Spinner } from '@zonofi/shared';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { AssignedTeamMembersModal } from '../assign-team-members-modal/assigned-team-members-modal';
import { findTagType, StatusDisplayMap } from '../../helpers';
import { TagsIcon } from '../constants';
import { useAssignTeamMember, useUpdateStatus } from '../hooks';
import { ConversationModalState, ModalContentItemData } from '../types';
import { ToastMessageProps, ZoButton } from '@zonofi/zo-components';
import { CreateConversationTagsModal } from '../create-convresation-tags-modal/create-conversation-tags-modal';
import Popup from 'reactjs-popup';
import { PopupActions } from 'reactjs-popup/dist/types';
import { Modal } from '@mui/material';

interface ConversationSummaryProps {
  onAssignTeamMember: () => void;
  updateConversations?: (val: ConversationData) => void;
  modalState?: ConversationModalState;
  setToast: React.Dispatch<React.SetStateAction<ToastMessageProps>>;
  loading?: boolean;
  setLoading?: (val: boolean) => void;
  createNewTag?: (tag: string) => void;
  removeCurrentTag?: (tag: string, fn?: () => void) => void;
  editCurrentTag?: (tag: string, updatedTag: string, fn: () => void) => void;
}

export const ConversationSummary: React.FC<ConversationSummaryProps> = ({
  onAssignTeamMember,
  updateConversations = () => {},
  modalState = {} as ConversationModalState,
  setToast,
  loading = false,
  setLoading = () => {},
  createNewTag = () => {},
  removeCurrentTag = () => {},
  editCurrentTag = () => {},
}) => {
  const tagsContainerRef = useRef<PopupActions>(null);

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
  const [tagToEdit, setTagtoEdit] = useState<string | undefined>();
  const [tagToDelete, setTagToDelete] = useState<string | undefined>();
  const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false);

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
        <div className="conversation-summary-top-tags">
          <div className="conversation-summary-add-tags-container">
            <div
              className="conversation-summary-add-tags-btn"
              onClick={() => {
                setShowAddTagsModal(true);
                setTagtoEdit(undefined);
                setTagToDelete(undefined);
                tagsContainerRef.current?.close();
              }}
            >
              {/* <SHARED_SVGS.AddCircleUnfilled
                width={9}
                height={9}
                color="#ffffff"
              /> */}
              <img
                src={SHARED_SVGS.AddCircleBlueOutlined}
                width={16}
                height={16}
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
                onEdit={(tag, updatedTag) => {
                  editCurrentTag(tag, updatedTag, () => {
                    setTagtoEdit(undefined);
                  });
                }}
                tagToEdit={tagToEdit}
              />
            )}
          </div>
          <Popup
            ref={tagsContainerRef}
            onOpen={() => {
              setShowAddTagsModal(false);
            }}
            closeOnEscape
            arrow={false}
            on={['hover']}
            position="bottom left"
            className="conversation-tags-modal-container"
            trigger={
              <div className="conversation-summary-display-tags">
                {tags?.map((x, idx) => {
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
                        style={{ padding: 0 }}
                        onClick={() => {
                          setTagToDelete(x);
                          setOpenDeleteModal(true);
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            }
          >
            <div className="conversation-tags-modal">
              {tags?.map((x, idx) => {
                const tagKey = findTagType(x);
                return (
                  <span className="conversation-tags-modal-each">
                    <span
                      key={`key-${idx}`}
                      className={`conversation-tags-${tagKey} conversation-tags-modal-each-tag primary-font-semibold seller-font-size-small`}
                    >
                      {TagsIcon[tagKey]} {startCase(camelCase(x))}
                    </span>
                    <div className="conversation-tags-modal-each-options">
                      <SHARED_SVGS.EditIcon
                        width={14}
                        height={14}
                        className="conversation-tags-modal-each-options-edit"
                        onClick={() => {
                          setTagtoEdit(x);
                          setShowAddTagsModal(true);
                          tagsContainerRef?.current?.close();
                        }}
                      />
                      <SHARED_SVGS.DeleteNewIcon
                        width={16}
                        height={16}
                        color="#DD360C"
                        className="conversation-tags-modal-each-options-delete"
                        onClick={() => {
                          setTagToDelete(x);
                          setOpenDeleteModal(true);
                          tagsContainerRef?.current?.close();
                        }}
                      />
                    </div>
                  </span>
                );
              })}
              <span
                className="conversation-tags-modal-each"
                onClick={() => {
                  setTagtoEdit(undefined);
                  setTagToDelete(undefined);
                  setShowAddTagsModal(true);
                  tagsContainerRef?.current?.close();
                }}
              >
                <span className="conversation-tags-modal-each-add primary-font-regular seller-font-size-mini">
                  <SHARED_SVGS.AddCircleUnfilled
                    width={10}
                    height={10}
                    color="#ffffff"
                  />
                  Create New Tag
                </span>
              </span>
            </div>
          </Popup>
        </div>
      </div>
      {((summary && summary?.length > 0) ||
        (lastMessage && lastMessage?.length > 0)) && (
        <div className="conversation-summary-divider" />
      )}
      <div className="conversation-summary-assignee">
        <div
          className={`status-details ${
            changeStatusDropdownOpen ? 'same-background' : ''
          } ${statusClassName} primary-font-semibold conversation-summary-status-dropdown seller-font-size-small`}
          onClick={() => {
            setChangeStatusDropdownOpen((prev) => !prev);
          }}
        >
          <div className={`marker ${statusClassName}`} />
          {StatusDisplayMap[status]}
          {changeStatusDropdownOpen ? (
            <CustomSvg
              svg={SHARED_SVGS.SelectArrowUpComp}
              width={14}
              height={14}
              colors={{
                fill:
                  {
                    open: '#8c3cff',
                    'in-progress': '#b57900',
                    close: '#249f6c',
                    assigned: '#0067ff',
                  }[statusClassName] || '#454545',
              }}
            />
          ) : (
            <CustomSvg
              svg={SHARED_SVGS.SelectArrowDownComp}
              width={14}
              height={14}
              colors={{
                fill:
                  {
                    open: '#8c3cff',
                    'in-progress': '#b57900',
                    close: '#249f6c',
                    assigned: '#0067ff',
                  }[statusClassName] || '#454545',
              }}
            />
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
            style={{
              backgroundColor: expanded ? '#EAF8F2' : 'transparent',
            }}
          >
            <img src={SHARED_SVGS.TeamMembers} alt="team memmbers icon" />
            <span className="conversation-summary-assignee-names primary-font-regular seller-font-size-small">
              {assignedTo.map(({ teamMemberName }) => teamMemberName)?.[0]}
              {assignedTo?.slice(1)?.length > 0 &&
                `,+${assignedTo?.slice(1)?.length}`}
            </span>
            {expanded ? (
              <CustomSvg
                svg={SHARED_SVGS.SelectArrowUpComp}
                width={14}
                height={14}
                colors={{
                  fill: '#249F6C',
                }}
              />
            ) : (
              <CustomSvg
                svg={SHARED_SVGS.SelectArrowDownComp}
                width={14}
                height={14}
                colors={{
                  fill: '#249F6C',
                }}
              />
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
        <Modal
          open={openDeleteModal}
          onClose={() => {
            setOpenDeleteModal(false);
          }}
          children={
            <div className="delete-tags-modal">
              <img
                src={SHARED_PNGS.DeleteBucketLargeImage}
                width={120}
                height={120}
                alt="delete bucket"
              />
              <div className="delete-tags-modal-text">
                <span className="delete-tags-modal-text-header seller-font-size-heading-large primary-font-semibold">
                  Delete “
                  <span role="img" aria-label="warning">
                    🚨
                  </span>{' '}
                  Urgent” Tag
                </span>
                <span className="delete-tags-modal-text-description seller-font-size-regular primary-font-regular">
                  Are you sure you want to delete this Tag?
                </span>
              </div>
              <div className="delete-tags-modal-btn-container">
                <ZoButton
                  label="Cancel"
                  variant="secondary"
                  onClick={() => {
                    setOpenDeleteModal(false);
                    setTagToDelete(undefined);
                  }}
                  className="seller-font-size-regular primary-font-regular delete-tags-modal-btn-container-cancel"
                />
                <ZoButton
                  label="Delete"
                  variant="primary"
                  onClick={() => {
                    tagToDelete &&
                      removeCurrentTag(tagToDelete, () => {
                        setOpenDeleteModal(false);
                        setTagToDelete(undefined);
                      });
                  }}
                  className="seller-font-size-regular primary-font-regular delete-tags-modal-btn-container-delete"
                />
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
};
