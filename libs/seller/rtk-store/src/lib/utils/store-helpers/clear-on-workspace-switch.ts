import { clearAllChannelData } from '../../channel/slice';
import { clearSession } from '../../customers/slice';
import { removeEvents } from '../../events/slice';
import { dispatch } from '../../root/store';
import { clearConnectedWabaAccounts } from '../../waha/slice';

export const clearDataOnWorkspaceSwitch = () => {
  dispatch(clearAllChannelData());
  dispatch(clearSession());
  dispatch(removeEvents());
  dispatch(clearConnectedWabaAccounts());
};
