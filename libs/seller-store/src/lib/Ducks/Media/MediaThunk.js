import {ToastAndroid} from 'react-native';
// import {
//   getWorkspacesSuccess,
//   getWorkspacesFailed,
//   addWorkspace,
// } from './EventsSlice';
import {updateUser} from '../User/UserSlice';
import {channelsOperations} from '../Channels';
import {linkedWorkspacesOperations} from '../LinkedWorkspaces';
import {userOperations} from '../User';
import {sessionOperations} from '../Session';
import {pubnubOperations} from '../Pubnub';

export const getMediaFromServer = (payload) => async (dispatch) => {
  try {
  } catch (err) {
    console.log(err);
    // ToastAndroid.showWithGravityAndOffset(
    //   'Error getting workspaces.',
    //   ToastAndroid.LONG,
    //   ToastAndroid.BOTTOM,
    //   0,
    //   150,
    // );
  }
};

export const createMediaItem = (payload) => async (dispatch) => {
  const {workspaceObj} = payload;
  try {
  } catch (err) {
    console.log(err);
    // ToastAndroid.showWithGravityAndOffset(
    //   'Error getting workspaces.',
    //   ToastAndroid.LONG,
    //   ToastAndroid.BOTTOM,
    //   0,
    //   150,
    // );
  }
};
