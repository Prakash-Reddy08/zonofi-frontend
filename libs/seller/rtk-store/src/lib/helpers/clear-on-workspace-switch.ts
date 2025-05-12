import { clearAllChannelData } from '../channel';
import { clearSession } from '../customers';
import { removeEvents } from '../events';
import { dispatch } from '../root';

export const clearDataOnWorkspaceSwitch = () => {
  dispatch(clearAllChannelData());
  dispatch(clearSession());
  dispatch(removeEvents());
};
