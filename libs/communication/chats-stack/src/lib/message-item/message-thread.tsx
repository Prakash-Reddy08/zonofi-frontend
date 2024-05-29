import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePubNub } from 'pubnub-react';
import {
  dispatch,
  getAllThreads,
  updateCurrentChannel,
  updateThreadTabNavigationValue,
  useAppSelector,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import { displayDateTime } from '@zonofi/pubnub-common';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface MessageThreadProps {
  threadId: string;
  timeToken: string;
}

const MessageThread: React.FC<MessageThreadProps> = ({
  threadId,
  timeToken,
}) => {
  const navigate = useNavigate();
  const pubnub = usePubNub();
  const allThreads = useAppSelector(getAllThreads);
  const thread = allThreads?.[threadId];
  const [messageCount, setMessageCount] = useState(0);

  useEffect(() => {
    const getMessageCount = async () => {
      try {
        const response = await pubnub.messageCounts({
          channels: [threadId],
          channelTimetokens: [timeToken],
        });
        setMessageCount(response?.channels?.[threadId] || 0);
      } catch (error) {
        console.error('Error fetching message count:', error);
      }
    };

    if (threadId) {
      getMessageCount();
    }
  }, [pubnub, threadId, timeToken]);

  const navigateToThread = () => {
    if (threadId) {
      dispatch(updateThreadTabNavigationValue(ChannelTypeEnum.ISSUETHREAD));
      dispatch(updateCurrentChannel(threadId));
      navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
    }
  };

  if (threadId && thread) {
    return (
      <div className="view-thread" onClick={navigateToThread}>
        <span className="contents">
          <span className="replyCount">{`${messageCount} replies`}</span>
          <span className="text lastReply">
            {thread.latestMessageTimeToken &&
              `Last reply ${displayDateTime(
                thread.latestMessageTimeToken
              ).toLowerCase()}`}
          </span>
          <span className="text view">View Thread</span>
        </span>
        <span className="arrow">
          <COMMS_SVGS.RightArrow
            style={{
              color: '#4481b4',
            }}
          />
        </span>
      </div>
    );
  }

  return null;
};

export default MessageThread;
