import React, { useContext, useEffect } from 'react';
import './chat-action-view-issue-thread.scss';
import {
  dispatch,
  getChatActionDrawer,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatSVGS, useGetChannelDetails } from '@zonofi/chats-common';
import { CustomSvg, ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../assets';
import moment from 'moment';
import { MessageInput, MessageList } from '@zonofi/chats-web';
import { ChatActionType } from '@zonofi/common';
import { Skeleton } from '@mui/material';

export const ChatActionViewIssueThreadDrawer: React.FC<any> = () => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const channelId = actionDrawer?.channelId;
  const { getChannelDetails, channelDetails, channelDetailsIsLoading } =
    useGetChannelDetails({});

  console.log('channelId: ', channelId);
  console.log('channelDetails: ', channelDetails);

  useEffect(() => {
    if (channelId) {
      getChannelDetails(channelId, true);
    }
  }, [channelId]);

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
              channelDetails?.channelName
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
        <div
          onClick={() => {
            dispatch(
              updateChatActionDrawer({
                open: false,
                type: ChatActionType.NONE,
              })
            );
          }}
        >
          <CustomSvg
            colors={{
              fill: 'rgb(128, 130, 133);',
              stroke: 'rgb(128, 130, 133);',
            }}
            svg={COMMS_SVGS.CloseCross}
            className="chat-action-view-issue-header-close"
          />
        </div>
      </div>
      <div className="chat-action-view-issue-info-section"></div>
      <div
        className="chat-action-view-issue-conversation conversation"
        style={{
          backgroundImage: `url(${ChatSVGS.ChatBackground})`,
        }}
      >
        <MessageList
          isAppChannel={false}
          navigateToIssueThread={() => {}}
          channelId={channelId}
        />
      </div>
      <MessageInput
        hidden={false}
        handleUploadMedia={() => {}}
        onCustomerLocked={() => {}}
        channelId={channelId}
        showChatActionMenu={false}
      />
    </div>
  );
};
