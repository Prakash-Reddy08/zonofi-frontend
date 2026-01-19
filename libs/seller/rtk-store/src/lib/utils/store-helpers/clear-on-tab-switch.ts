import { clearAllChannelData, updateCurrentChannel } from '../../channel/slice';
import {
  clearAppliedFilter,
  updateSearchKey,
  updateSearchActive,
} from '../../filter/slice';
import {
  clearAllMessageData,
  closeChatActionDrawer,
} from '../../message/slice';
import { dispatch } from '../../root/store';

export const clearOnTabSwitch = () => {
  dispatch(clearAppliedFilter());
  dispatch(updateSearchKey(''));
  dispatch(updateSearchActive(false));
  dispatch(updateCurrentChannel(''));
  dispatch(clearAllMessageData());
  dispatch(closeChatActionDrawer());
  dispatch(clearAllChannelData());
};
