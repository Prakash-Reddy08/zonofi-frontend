import React, { useContext, useEffect } from 'react';
import './chat-action-view-issue-thread.scss';
import { getChatActionDrawer, useAppSelector } from '@zonofi/seller-rtk-store';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { CustomSvg, ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '../../../assets';
import moment from 'moment';

export const ChatActionViewIssueThreadDrawer: React.FC<any> = () => {
  const { theme } = useContext(ThemeContext);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const channelId = actionDrawer?.channelId;
  const { getChannelDetails, channelDetails } = useGetChannelDetails({});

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
            {/* {channelDetails?.channelName} */}
            Please allow us some time before we process your order
            request.Please allow us some time before we process your order
            request.Please allow us some time before we process your order
            request.Please allow us some time before we process your order
            request.
          </span>
          <span
            className="chat-action-view-issue-channel-created"
            style={{ ...theme.fontConfig.regular }}
          >
            Created on: {moment(channelDetails?.createdAt).format('DD/MM/YYYY')}
          </span>
        </div>
        <div>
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
      <div className="chat-action-view-issue-conversation"></div>
    </div>
  );
};
