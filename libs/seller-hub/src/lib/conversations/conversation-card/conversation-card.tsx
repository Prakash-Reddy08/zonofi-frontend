import React, { useMemo } from 'react';
import { SwipeableCard } from '../../components';
import './conversation-card.scss';
import {
  APP_TYPE,
  ConversationData,
  ConversationStatusGroup,
  dispatch,
  getAppState,
  getWorkspaceId,
  updateChannel,
  updateCurrentConversation,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/zono-money-store';
import { formatRelativeTime } from '@zonofi/common/functions/datetime-operations';
import { SVGS } from '../../assets';
import { camelCase, startCase } from 'lodash';
import { OptionButtonsProps, SwipeOptionButtons } from './swipe-option-buttons';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot-horizontal.svg';
import { ReactComponent as UserFilled } from '@zonofi/svg-icons/user-filled.svg';
import { titleTruncate } from '@zonofi/common/functions/title-truncate';
import { useNavigate } from 'react-router-dom';
import { FIELD_OPS_ROUTES, SELLER_WEBAPP_ROUTES } from '../../constants';
import { StatusClassMap } from '../hooks/get-conversation-list';
import { TagsKey } from '../contstants';
import { ConversationTags } from '../conversation-tags/conversation-tags';

interface ConversationCardProps extends ConversationData {
  onAssignTeamMember: () => void;
  onMoreAction: () => void;
  findStatusCategory: (status: string) => ConversationStatusGroup;
  findTagType: (tag: string) => TagsKey;
}

export const ConversationCard: React.FC<ConversationCardProps> = ({
  onAssignTeamMember,
  onMoreAction,
  findStatusCategory,
  findTagType,
  ...item
}) => {
  const {
    customerName = '',
    lastMessage,
    status,
    lastMessageAt,
    metadata,
    conversationId,
    summary,
    customerId,
    chatId,
    isWidgetChat,
  } = item;

  const { assignedTo = [], tags = [], customerType } = metadata ?? {};

  const navigate = useNavigate();

  const workspaceId = useAppSelector(getWorkspaceId);
  const appState = useAppSelector(getAppState);

  const [channelDetailsApi] = useLazyGetChannelDetailsQuery();

  const islockedWidgetChat = useMemo(
    () => (isWidgetChat && chatId === customerId) || !customerId,
    [isWidgetChat, chatId, customerId]
  );

  const options: OptionButtonsProps[] = [
    {
      background: '#8C8C8C',
      icon: <ThreeDot color="#8C8C8C" height={24} width={24} />,
      onPress: onMoreAction,
      title: 'More',
    },
    {
      background: '#8C3CFF',
      icon: <UserFilled color="#8C3CFF" height={24} width={24} />,
      onPress: onAssignTeamMember,
      title: 'Assign Member',
    },
  ];

  const statusClassName = StatusClassMap[findStatusCategory(status)];

  const handleChannelUpdate = () => {
    if (customerId && workspaceId) {
      const payload = {
        workspaceId,
        sellerWorkspaceId: workspaceId,
        customerId,
        channelType: 'C',
      };
      channelDetailsApi(payload)?.then((res) => {
        if (res?.data) {
          dispatch(updateChannel(res.data));
        }
      });
    }
  };

  return (
    <SwipeableCard
      swipeableClassName="conversation-card-swipeable font-regular"
      className="conversation-card-container font-regular"
      rightButton={{
        element: <SwipeOptionButtons options={options} />,
        onPress: () => {},
        buttonWidth: 180,
      }}
      isSwipeDisabled={islockedWidgetChat}
    >
      <div
        className="conversation-card"
        onClick={() => {
          handleChannelUpdate();
          dispatch(updateCurrentConversation(item));
          if (!islockedWidgetChat) {
            const routeToNavigate =
              appState === APP_TYPE.FIELDS_OPS
                ? FIELD_OPS_ROUTES.ISSUE_DETAILS
                : SELLER_WEBAPP_ROUTES.CONVERSATION_LIST;
            navigate(`${routeToNavigate}/${conversationId}`);
          }
        }}
      >
        <div className="conversation-metadata font-semibold">
          <div className="conversation-status">
            {/* <div className="ticket-details"></div> */}
            <div className={`status-details ${statusClassName}`}>
              <div className={`marker ${statusClassName}`} />
              {startCase(status)}
            </div>
            {islockedWidgetChat && (
              <img src={SVGS.LockIcon} height={12} width={12} />
            )}
            {assignedTo?.length > 0 && (
              <div className="assignee-details">
                <UserFilled color="#249F6C" />
                {`${titleTruncate(assignedTo?.[0]?.teamMemberName, 20)}${
                  assignedTo.length - 1 > 0 ? ` + ${assignedTo.length - 1}` : ''
                }`}
              </div>
            )}
          </div>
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
          <div className="conversation-customer-last-message font-regular conversation-last-message-clamp">
            {summary ?? lastMessage}
          </div>
        </div>
        {(tags.length > 0 || customerType) && (
          <div className="conversation-tags">
            {customerType && (
              <div
                className={`conversation-tags-${customerType} font-semibold`}
              >
                {startCase(camelCase(customerType))}
              </div>
            )}
            <ConversationTags
              tags={tags}
              findTagType={findTagType}
              visibleCount={2}
            />
          </div>
        )}
      </div>
    </SwipeableCard>
  );
};
