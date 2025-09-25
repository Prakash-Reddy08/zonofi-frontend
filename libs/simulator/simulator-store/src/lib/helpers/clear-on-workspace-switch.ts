import { clearAllChannelData } from '../channel';
import { clearSession } from '../customers';
import { removeEvents } from '../events';
import { dispatch } from '../root';
import { clearConnectedWabaAccounts } from '../waha';

export const clearDataOnWorkspaceSwitch = () => {
  dispatch(clearAllChannelData());
  dispatch(clearSession());
  dispatch(removeEvents());
  dispatch(clearConnectedWabaAccounts());
};
