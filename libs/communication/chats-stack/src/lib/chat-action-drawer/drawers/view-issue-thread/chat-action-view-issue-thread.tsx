import React, { useContext } from 'react';
import './chat-action-view-issue-thread.scss';
import { dispatch, updateChatActionDrawer } from '@zonofi/seller-rtk-store';
import { ChatSVGS, useChatActionViewIssueThread } from '@zonofi/chats-common';
import { ALL_ROUTES, ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../assets';
import moment from 'moment';
import { MessageInput, MessageList } from '@zonofi/chats-web';
import { ChatActionType } from '@zonofi/common';
import { Skeleton } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { camelCase, startCase } from 'lodash';

export const ChatActionViewIssueThreadDrawer: React.FC<any> = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Adding here so that hook can be used for mobile
  const onSuccess = () => {
    navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
  };

  const {
    channelDetails,
    channelDetailsIsLoading,
    subChannelId,
    onUpdateThread,
    navigateToIssueThread,
    updateThreadAPIResponse,
    isThreadActive,
  } = useChatActionViewIssueThread({ onSuccess });

  return (
    <div className="chat-action-view-issue-container">
      <div className="chat-action-view-issue-header">
        <div className="chat-action-view-issue-channel-info">
          <span
            className="chat-action-view-issue-channel-name"
            style={{ ...theme.fontConfig.semiBold }}
          >
            {channelDetailsIsLoading ? (
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 12 }}
                width={150}
              />
            ) : (
              startCase(camelCase(channelDetails?.channelName))
            )}
          </span>
          <span
            className="chat-action-view-issue-channel-created"
            style={{ ...theme.fontConfig.regular }}
          >
            {channelDetailsIsLoading ? (
              <Skeleton
                animation="wave"
                variant="text"
                sx={{ fontSize: 12 }}
                width={60}
              />
            ) : (
              `Created on: ${moment(channelDetails?.createdAt).format(
                'DD/MM/YYYY'
              )}`
            )}
          </span>
        </div>
        <div className="chat-action-view-issue-channel-action">
          <div
            className={`comms-font-size-small ${
              isThreadActive
                ? 'chat-action-view-issue-mark-as-resolved'
                : 'chat-action-view-issue-mark-as-resolved-inactive'
            } `}
            style={{ ...theme.fontConfig.regular }}
            onClick={onUpdateThread}
          >
            {updateThreadAPIResponse?.isLoading
              ? 'Please wait...'
              : isThreadActive
              ? `Mark as Resolved`
              : 'Re-Open Issue'}
          </div>
          <ChatSVGS.Redirect
            onClick={() => {
              navigateToIssueThread(subChannelId || '');
            }}
            className="chat-action-view-issue-redirect"
          />

          <COMMS_SVGS.CloseCross
            onClick={() => {
              dispatch(
                updateChatActionDrawer({
                  open: false,
                  type: ChatActionType.NONE,
                })
              );
            }}
            color="#808285"
            width={13}
            height={13}
            className="chat-action-view-issue-header-close"
          />
        </div>
      </div>
      <div className="chat-action-view-issue-info-section"></div>
      <div className="chat-action-view-issue-conversation conversation">
        <MessageList
          isAppChannel={false}
          navigateToIssueThread={() => {}}
          channelId={subChannelId}
          showGroupMessages={false}
        />
      </div>
      <MessageInput
        hidden={false}
        handleUploadMedia={() => {}}
        onCustomerLocked={() => {}}
        channelId={subChannelId}
        showChatActionMenu={false}
      />
    </div>
  );
};
