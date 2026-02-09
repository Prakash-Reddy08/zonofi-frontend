import { usePubnubListener } from '@zonofi/chats-common';
import { useHandleLastVisitTime } from '@zonofi/chats-web';
import { useApplySiftFromReduxStore } from '../navigator/utils/apply-sift-from-redux-store';

export const AppEffects = () => {
  usePubnubListener();
  useHandleLastVisitTime();
  useApplySiftFromReduxStore();

  return null;
};
