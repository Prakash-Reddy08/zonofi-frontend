import { updateLastVisitTimetoken } from '@zonofi/chats-common';
import { getCurrentChannelId, useAppSelector } from '@zonofi/seller-rtk-store';
import { usePubNub } from 'pubnub-react';
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export const useHandleLastVisitTime = () => {
  const pubnub = usePubNub();
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const currentChannel = useAppSelector(getCurrentChannelId);
  const previousChannel = useRef(currentChannel);

  const isPathChanged = useMemo(
    () => previousPath.current !== location.pathname,
    [location.pathname]
  );

  const updateLastVisitForChannels = useCallback(() => {
    if (
      previousPath.current !== location.pathname &&
      previousChannel.current !== currentChannel
    ) {
      updateLastVisitTimetoken(pubnub, previousChannel.current);
      updateLastVisitTimetoken(pubnub, currentChannel);
    }

    previousPath.current = location.pathname;
    previousChannel.current = currentChannel;
  }, [currentChannel, location.pathname, pubnub]);

  useEffect(() => {
    updateLastVisitForChannels();
  }, [updateLastVisitForChannels]);

  useEffect(() => {
    const handleSessionEnd = async (event: Event) => {
      event.preventDefault();
      updateLastVisitTimetoken(pubnub, currentChannel);
    };
    window.addEventListener('pagehide', handleSessionEnd);

    return () => {
      window.removeEventListener('pagehide', handleSessionEnd);
    };
  }, [currentChannel, pubnub]);
};
