import { Api } from '../../State/Middlewares';
import { ToastAndroid } from 'react-native';
import { updateUser } from '../User/UserSlice';
import { channelsOperations } from '../ChannelsNew';

// export const getWorkspacesFromServer = (payload) => async (dispatch) => {
//   try {
//     const response = await Api.get('workspaces', {token: payload?.token ?? ''});
//     let {workspaces} = response.data;
//     let channels = [];
//     workspaces = workspaces.map((workspace) => {
//       if (workspace.channels) {
//         let channelIds = workspace.channels.map((channel) => {
//           channels.push({...channel, id: channel.id});
//           return channel.ownerId;
//         });
//         workspace.channels = channelIds;
//       } else {
//         workspace.channels = [];
//       }
//       return workspace;
//     });

//     console.log('channels in thunk', channels);

//     dispatch(channelsOperations.addChannels(channels));
//     dispatch(getWorkspacesSuccess({workspaces: workspaces}));
//     // Analytics.track('otp_verified', {mobile: payload.mobile});
//   } catch (err) {
//     dispatch(getWorkspacesFailed(err.toString()));
//     console.log(err);
//     // ToastAndroid.showWithGravityAndOffset(
//     //   'Error getting workspaces.',
//     //   ToastAndroid.LONG,
//     //   ToastAndroid.BOTTOM,
//     //   0,
//     //   150,
//     // );
//   }
// };

// export const createWorkspace = (payload) => async (dispatch) => {
//   const {workspaceObj} = payload;
//   try {
//     const response = await Api.post('workspaces', workspaceObj);
//     let workspace = response.data;
//     let userData = {
//       workspaceId: workspace.id,
//       id: workspace.userId,
//     };
//     dispatch(addWorkspace(workspace));
//     dispatch(updateUser(userData));
//     payload.successCallBack();
//     // Analytics.track('otp_verified', {mobile: payload.mobile});
//   } catch (err) {
//     dispatch(getWorkspacesFailed(err.toString()));
//     console.log(err);
//     // ToastAndroid.showWithGravityAndOffset(
//     //   'Error getting workspaces.',
//     //   ToastAndroid.LONG,
//     //   ToastAndroid.BOTTOM,
//     //   0,
//     //   150,
//     // );
//   }
// };
