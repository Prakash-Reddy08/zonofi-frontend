//@ts-nocheck
import { channelsOperations } from '.';
import { Api } from '../../Middlewares';
import {
  UploadToS3New,
  createUUID,
  UploadToS3,
  bugsnagService,
} from '@zonofi/seller-utilities';
import {
  addChannel,
  addChannels,
  updateChannels,
  updateChannel,
  removeChannel,
} from './ChannelsReducer';
import { initializeChannel } from './Utils';
import { AlertMessage } from '@zonofi/shared';
import { updateThread } from '../Threads/ThreadsSlice';
import { findChannelsGroupIdandUpdate } from './Selectors';
import { Platform } from 'react-native';

// import {pubnubOperations} from '../Pubnub';

const isWeb = () => {
  return Platform.OS === 'web';
};
//@ts-ignore
export const createChannel = (payload) => async (dispatch) => {
  const { channelObj } = payload;
  try {
    const response = await Api.post('channel', channelObj);
    if (response?.status === 200) {
      const channel = response.data;
      let mediaItem = {};
      if (channel?.signedUrl?.presignedUrl) {
        mediaItem = {
          mediaID: createUUID(),
          channelID: channel.id,
          mimeType: channelObj.contentType,
          contentUrl: `${channel.id}.${channelObj.contentType.split('/')[1]}`,
          contentType: 'image',
          isLoading: false,
          localPath: channelObj?.localPath,
          storageStatus: 'P',
          messageID: '',
        };
        const file = {
          uri: channelObj?.localPath,
          name: `${channel.id}.${channelObj.contentType.split('/')[1]}`,
          type: channelObj.contentType,
        };
        const isUploaded = isWeb()
          ? await UploadToS3New(channel?.signedUrl?.presignedUrl, file)
          : await UploadToS3(channel?.signedUrl?.presignedUrl, file);
        console.log('isUploaded', isUploaded);
      }
      const initializeChannelData = initializeChannel(response.data);
      const modifiedChannel = {
        ...initializeChannelData,
        avatar: mediaItem,
      };
      console.log('modified channel', modifiedChannel);
      //@ts-ignore
      dispatch(addChannel(modifiedChannel));
      // if (channelObj.linkedWorkspaceId === '') {
      //   let workspaces = workspacesOperations.getWorkspaceById(
      //     channelObj.workspaceId,
      //   );
      //   let channelId = channel.id;
      //   let channels = [...workspaces.channels, channelId];
      //   let modifiedWorkspaces = {
      //     ...workspaces,
      //     channels,
      //   };
      //   console.log('modified workspaces', modifiedWorkspaces);
      //   dispatch(workspacesOperations.updateWorkspace(modifiedWorkspaces));
      // } else {
      //   let linkedWorkspaceById = linkedWorkspacesOperations.getLinkedWorkspaceById(
      //     channelObj.linkedWorkspaceId,
      //   );
      //   let channelId = channel.id;
      //   let channels = [...linkedWorkspaceById.channels, channelId];
      //   let modifiedLinkedWorkspaces = {
      //     ...linkedWorkspaceById,
      //     channels,
      //   };
      //   dispatch(
      //     linkedWorkspacesOperations.updateLinkedWorkspace(
      //       modifiedLinkedWorkspaces,
      //     ),
      //   );
      // }dispatch(addChannel(modifiedChannel));
      // if (channelObj.linkedWorkspaceId === '') {
      //   let workspaces = workspacesOperations.getWorkspaceById(
      //     channelObj.workspaceId,
      //   );
      //   let channelId = channel.id;
      //   let channels = [...workspaces.channels, channelId];
      //   let modifiedWorkspaces = {
      //     ...workspaces,
      //     channels,
      //   };
      //   console.log('modified workspaces', modifiedWorkspaces);
      //   dispatch(workspacesOperations.updateWorkspace(modifiedWorkspaces));
      // } else {
      //   let linkedWorkspaceById = linkedWorkspacesOperations.getLinkedWorkspaceById(
      //     channelObj.linkedWorkspaceId,
      //   );
      //   let channelId = channel.id;
      //   let channels = [...linkedWorkspaceById.channels, channelId];
      //   let modifiedLinkedWorkspaces = {
      //     ...linkedWorkspaceById,
      //     channels,
      //   };
      //   dispatch(
      //     linkedWorkspacesOperations.updateLinkedWorkspace(
      //       modifiedLinkedWorkspaces,
      //     ),
      //   );
      // }
    }
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in creating channel' });
      console.log(err);
    }
  }
};

export const createCustomerChannel = (payload) => async (dispatch) => {
  const { channelObj } = payload;
  try {
    const response = await Api.post('channels/customerchannel', channelObj);
    if (response?.status === 200) {
      const data = response?.data;
      const channels = [];
      data.map(async (channel) => {
        let mediaItem = {};
        if (channel?.signedUrl?.presignedUrl) {
          mediaItem = {
            mediaID: createUUID(),
            channelID: channel.id,
            mimeType: channelObj.contentType,
            contentUrl: `${channel.id}.${channelObj.contentType.split('/')[1]}`,
            contentType: 'image',
            isLoading: false,
            localPath: channelObj?.localPath,
            storageStatus: 'P',
            messageID: '',
          };
          const file = {
            uri: channelObj?.localPath,
            name: `${channel.id}.${channelObj.contentType.split('/')[1]}`,
            type: channelObj.contentType,
          };
          const isUploaded = isWeb()
            ? await UploadToS3New(channel?.signedUrl?.presignedUrl, file)
            : await UploadToS3(channel?.signedUrl?.presignedUrl, file);
          console.log('isUploaded', isUploaded);
        }
        const initializeChannelData = initializeChannel(channel);
        const modifiedChannel = initializeChannelData;
        modifiedChannel.avatar = mediaItem;
        channels.push(modifiedChannel);
        // return modifiedChannel;
      });

      console.log('modified customer channel', channels);
      dispatch(addChannels(channels));
      channels[0].channelType === 'C' &&
        findChannelsGroupIdandUpdate(channels[0]);
    }
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in creating customer channel' });
      console.log(err);
    }
  }
};

export const editChannel = (payload) => async (dispatch) => {
  const { channelObj } = payload;
  try {
    const response = await Api.post('channel', channelObj);
    let mediaItem = {};
    if (response?.status === 200) {
      if (channelObj?.contentType) {
        mediaItem = {
          mediaID: createUUID(),
          channelID: channelObj.channelId,
          mimeType: channelObj.contentType,
          contentUrl: `${channelObj.channelId}.${
            channelObj.contentType.split('/')[1]
          }`,
          contentType: 'image',
          isLoading: false,
          localPath: '',
          storageStatus: 'P',
          messageID: '',
        };
      }
      const channel = {
        id: channelObj.channelId,
        channelName: channelObj.channelName,
        description: channelObj.description,
        avatar: mediaItem,
      };
      //@ts-ignore
      dispatch(updateChannel(channel));
    }
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in edit channel' });
      console.log(err);
    }
  }
};

export const updateUnreadMessageCounts = (payload) => async (dispatch) => {
  const unreadMessageCounts = payload;
  console.log('in update unread message counts', unreadMessageCounts);
  try {
    const channels = [];
    Object.entries(unreadMessageCounts).forEach(([key, value]) => {
      if (value) {
        channels.push({
          id: key,
          unreadMessageCount: value,
        });
      }
    });

    console.log('channels xxx', channels);

    dispatch(updateChannels(channels));
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in updating unread msg count' });
      console.log(err);
    }
  }
};

export const getChannelMembers = (payload) => async (dispatch) => {
  const { id } = payload;

  try {
    const response = await Api.get(`channel/${id}`);
    const channelData = response.data;

    console.log('343432432q432', channelData);
    let mediaItem = {};
    if (channelData?.contentType) {
      mediaItem = {
        channelID: channelData.id,
        mediaID: createUUID(),
        mimeType: channelData?.contentType ?? '',
        contentUrl: `${channelData.id}.${
          channelData?.contentType.split('/')[1]
        }`,
      };
    }

    const channel = {
      id: channelData.id,
      members: channelData?.members ?? [],
      avatar: mediaItem,
      membersCount: channelData?.membersCount,
    };

    if (channelData.channelType === 'TH') {
      //@ts-ignore
      dispatch(updateThread(channel));
    } else {
      //@ts-ignore
      dispatch(updateChannel(channel));
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting channel members' });
      console.log(err);
    }
  }
};

export const addChannelMembers = (payload) => async (dispatch) => {
  const { channelObj } = payload;
  try {
    const response = await Api.post('channel/addMember', channelObj);
    const channelMembers = response.data;
    //@ts-ignore
    const channelData = channelsOperations.getChannelById(channelObj.channelId);
    const members = [...channelData.members, ...channelMembers.members];
    const channel = {
      id: channelObj.channelId,
      members,
      membersCount: channelMembers.membersCount.count,
    };
    //@ts-ignore
    dispatch(updateChannel(channel));
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in add member to channel' });
      console.log(err);
    }
  }
};

export const removeChannelMember = (payload) => async (dispatch) => {
  const { userId, channelId } = payload;
  try {
    const response = await Api.delete(
      `channelmember/remove/${userId}?channelId=${channelId}`
    );
    if (response.status === 200) {
      //@ts-ignore
      const channelData = channelsOperations.getChannelById(channelId);
      const members = channelData.members;
      const modifiedMembers = members.filter((member) => {
        return member.user.id !== userId;
      });
      const channel = {
        id: channelData.id,
        members: modifiedMembers,
        membersCount: modifiedMembers.length,
      };
      //@ts-ignore
      dispatch(updateChannel(channel));
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in removing member in channel' });
      console.log(err);
    }
  }
};

export const makeMemberAsAdmin = (payload) => async (dispatch) => {
  const { channelObj } = payload;
  try {
    const response = await Api.post('channelmember/role', channelObj);
    const responseData = response.data;
    //@ts-ignore
    const channelData = channelsOperations.getChannelById(channelObj.channelId);
    const members = channelData.members;
    const elementsIndex = members.findIndex(
      (member) => member.user.id == channelObj.userId
    );
    const modifiedMembers = [...members];
    modifiedMembers[elementsIndex] = {
      ...modifiedMembers[elementsIndex],
      role: 'admin',
    };
    const channel = {
      id: channelData.id,
      members: modifiedMembers,
    };
    //@ts-ignore
    dispatch(updateChannel(channel));
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in making member as admin for channel',
      });
      console.log(err);
    }
  }
};

export const changeChannelAccessType = (payload) => async (dispatch) => {
  const { channelObj } = payload;
  try {
    const response = await Api.post(
      `channels/access/${channelObj.channelId}/${channelObj.accessType}`
    );
    let channel = {};
    if (channelObj?.accessType === 'PVT') {
      channel = {
        id: channelObj.channelId,
        members: response?.data?.members,
        membersCount: response?.data?.membersCount?.count,
        accessType: 'PVT',
      };
    } else {
      channel = {
        id: channelObj.channelId,
        members: [],
        membersCount: 0,
        accessType: 'ALL',
      };
    }
    //@ts-ignore
    dispatch(updateChannel(channel));
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in changing accesstype for channel',
      });
      console.log(err);
    }
  }
};

export const leaveChannel = (payload) => async (dispatch) => {
  const { channelObj } = payload;

  try {
    const response = await Api.post(
      `channels/member/leaveChannel/${channelObj.channelId}/${channelObj.userId}`
    );
    if (response.status === 200) {
      //@ts-ignore
      const channelData = channelsOperations.getChannelById(
        channelObj.channelId
      );
      const members = channelData.members;
      const modifiedMembers = members.filter((member) => {
        return member.user.id !== channelObj.userId;
      });
      const channel = {
        id: channelData.id,
        members: modifiedMembers,
        membersCount: modifiedMembers.length,
      };
      //@ts-ignore
      dispatch(updateChannel(channel));
    } else if (response.status === 422) {
      AlertMessage('ERROR', `${response?.data?.message}`);
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in member leaving from channel' });
      console.log(err);
    }
  }
};
