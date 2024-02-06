import {
  dispatch,
  getAllThreads,
  updateCurrentChannel,
  updateCurrentThread,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './message-thread.scss';
import { usePubNub } from 'pubnub-react';
import { displayDateTime } from '@zonofi/comms-helpers';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface MessageThreadProps {
  threadId: string;
  timeToken: string;
}
export const MessageThread: React.FC<MessageThreadProps> = ({
  threadId,
  timeToken,
}) => {
  const navigate = useNavigate();
  const pubnub = usePubNub();
  const [messageCount, setMessageCount] = useState(0);
  const thread = useAppSelector(getAllThreads).find((x) => x.id === threadId);

  const getMessageCount = async () => {
    const response = await pubnub.messageCounts({
      channels: [threadId],
      channelTimetokens: [timeToken],
    });
    setMessageCount(response.channels[threadId] || 0);
  };

  const navigateToThread = () => {
    if (threadId) {
      dispatch(updateCurrentThread(threadId));
      navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
      dispatch(updateCurrentChannel(''));
    }
  };

  useEffect(() => {
    getMessageCount();
  }, [threadId, timeToken]);

  if (threadId) {
    return (
      <div className="view-thread" onClick={navigateToThread}>
        <span className="view-thread__contents">
          <span className="view-thread__replyCount">{`${messageCount} replies`}</span>
          <span className="view-thread__lastReply">
            {thread?.latestMessageTimeToken &&
              `Last reply ${displayDateTime(
                thread?.latestMessageTimeToken
              ).toLowerCase()}`}
          </span>
          <span className="view-thread__text">View Thread</span>
        </span>
        <span className="view-thread__arrow">
          <COMMS_SVGS.RightArrow />
        </span>
      </div>
    );
  }
  return null;
};
