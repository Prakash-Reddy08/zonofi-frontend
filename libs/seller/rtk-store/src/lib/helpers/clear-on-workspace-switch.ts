import { clearAllChannelData } from '../channel';
import { dispatch } from '../root';

export const clearDataOnWorkspaceSwitch = () => {
  dispatch(clearAllChannelData());
};
