import { useUpdateLastVisitedTime } from '@zonofi/simulator-chats-common';
import {
  ChannelTypeEnum,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/simulator-store';
import { useCallback, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export const useHandleLastVisitTime = () => {
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const currentChannel = useAppSelector(getCurrentChannel);
  const previousChannel = useRef(currentChannel);
  const { updateLastVisit } = useUpdateLastVisitedTime();

  const updateLastVisitForChannels = useCallback(() => {
    if (
      previousPath.current !== location.pathname &&
      previousChannel.current?.id !== currentChannel?.id
    ) {
      updateLastVisit({
        channelId: previousChannel.current?.id || '',
        isCustomerThread:
          previousChannel.current?.type === ChannelTypeEnum.CUSTOMERTHREAD,
      });
      updateLastVisit({
        channelId: currentChannel?.id || '',
        isCustomerThread:
          currentChannel?.type === ChannelTypeEnum.CUSTOMERTHREAD,
      });
    }

    previousPath.current = location.pathname;
    previousChannel.current = currentChannel;
  }, [currentChannel, location.pathname, updateLastVisit]);

  useEffect(() => {
    updateLastVisitForChannels();
  }, [updateLastVisitForChannels]);

  useEffect(() => {
    const handleSessionEnd = async (event: Event) => {
      event.preventDefault();
      updateLastVisit({
        channelId: currentChannel?.id || '',
        isCustomerThread:
          currentChannel?.type === ChannelTypeEnum.CUSTOMERTHREAD,
      });
    };
    window.addEventListener('pagehide', handleSessionEnd);

    return () => {
      window.removeEventListener('pagehide', handleSessionEnd);
    };
  }, [currentChannel, updateLastVisit]);
};
