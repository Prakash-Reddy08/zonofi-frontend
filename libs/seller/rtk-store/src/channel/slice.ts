import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { RootState } from '../root/types';
import { store } from '../root';
import { channelApi } from './api';
import { avatar, channelModel } from './model';
import _orderBy from 'lodash/orderBy';
import { workspacesOperations } from '../Workspaces';
import { linkedWorkspacesOperations } from '../LinkedWorkspaces';
import moment from 'moment';
import {
  UploadToS3New,
  isWeb,
  createUUID,
  UploadToS3,
} from '@zonofi/seller-helpers';
import { initializeChannel } from './utils';

export const CHANNEL_FEATURE_KEY = 'channelData';

export interface ChannelState {
  channels: channelModel[];
  page: number;
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  unreadCount: number;
  filterId: string;
}

export const initialChannelState: ChannelState = {
  channels: [],
  page: 1,
  startRecord: 0,
  endRecord: 0,
  totalRecords: 0,
  unreadCount: 0,
  filterId: '',
};

export const channelSlice = createSlice({
  name: CHANNEL_FEATURE_KEY,
  initialState: initialChannelState,
  reducers: {
    addChannel(state, action: PayloadAction<channelModel>) {
      state.channels.push(action.payload);
    },
    addChannels(state, action: PayloadAction<channelModel[]>) {
      state.channels = state.channels.concat(action.payload);
    },
    updateChannel(state, action: PayloadAction<channelModel>) {
      const idToUpdated = action.payload.id;
      state.channels = state.channels.map((channel: channelModel) =>
        channel.id === idToUpdated ? action.payload : channel
      );
    },
    updateChannels(state, action: PayloadAction<channelModel[]>) {
      const idsToUpdated = action.payload.map((channel) => {
        return channel.id;
      });
      state.channels = state.channels
        ? state.channels.map((channel: channelModel) => {
            return idsToUpdated.includes(channel.id)
              ? action.payload.find((payload) => payload.id === channel.id) ??
                  channel
              : channel;
          })
        : [];
    },
    updatePageNumber(state, action: PayloadAction<number>) {
      state.page = (state.page % action.payload) + 1;
    },
    updatePageNumber2(state, action: PayloadAction<number>) {
      state.page = state.page - 1 === 0 ? action.payload : state.page - 1;
    },
    updateStartRecord(state, action: PayloadAction<number>) {
      state.startRecord = action.payload;
    },
    updateEndRecord(state, action: PayloadAction<number>) {
      state.endRecord = action.payload;
    },
    updateTotalRecord(state, action: PayloadAction<number>) {
      state.totalRecords = action.payload;
    },
    updateTotalChannelUnreadCount(state, action: PayloadAction<number>) {
      state.unreadCount = action.payload;
    },
    filterCustomerGroupId(state, action: PayloadAction<string>) {
      state.filterId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      channelApi.endpoints.createChannel.matchFulfilled,
      (state, action) => {
        const channelObj = action.meta.arg.originalArgs;
        const channel = action.payload;
        let mediaItem = {};
        if (channel?.signedUrl?.presignedUrl) {
          mediaItem = {
            mediaID: createUUID(),
            channelID: channel.id,
            mimeType: channelObj.contentType,
            contentUrl: `${channel.id}.${
              channelObj?.contentType?.split('/')[1]
            }`,
            contentType: 'image',
            isLoading: false,
            localPath: channelObj?.localPath,
            storageStatus: 'P',
            messageID: '',
          };
          const file = {
            uri: channelObj?.localPath,
            name: `${channel.id}.${channelObj?.contentType?.split('/')[1]}`,
            type: channelObj.contentType,
          };
          isWeb()
            ? UploadToS3New(channel?.signedUrl?.presignedUrl, file).then()
            : UploadToS3(channel?.signedUrl?.presignedUrl, file).then();
        }
        const initializeChannelData = initializeChannel(action.payload);
        const modifiedChannel = {
          ...initializeChannelData,
          avatar: mediaItem,
        };

        action.payload = modifiedChannel;
        channelSlice.caseReducers.addChannels(state, action);
      }
    );
    builder.addMatcher(
      channelApi.endpoints.createCustomerChannel.matchFulfilled,
      (state, action) => {
        const channelObj = action.meta.arg.originalArgs;
        const data = action.payload;
        const channels: channelModel[] = [];
        data.map(async (channel: channelModel) => {
          let mediaItem = {};
          if (channel?.signedUrl?.presignedUrl) {
            mediaItem = {
              mediaID: createUUID(),
              channelID: channel.id,
              mimeType: channelObj.contentType,
              contentUrl: `${channel.id}.${
                channelObj?.contentType?.split('/')[1]
              }`,
              contentType: 'image',
              isLoading: false,
              localPath: channelObj?.localPath,
              storageStatus: 'P',
              messageID: '',
            };
            const file = {
              uri: channelObj?.localPath,
              name: `${channel.id}.${channelObj?.contentType?.split('/')[1]}`,
              type: channelObj.contentType,
            };
            const isUploaded = isWeb()
              ? await UploadToS3New(channel?.signedUrl?.presignedUrl, file)
              : await UploadToS3(channel?.signedUrl?.presignedUrl, file);
            console.log('isUploaded', isUploaded);
          }
          const oldChannel = state.channels.find((c) => c.id === channel.id);
          const initializeChannelData = initializeChannel(channel, oldChannel);
          const modifiedChannel = initializeChannelData;
          modifiedChannel.avatar = mediaItem as avatar;
          channels.push(modifiedChannel);
        });

        console.log('modified customer channel', channels);
        action.payload = channels;
        channelSlice.caseReducers.addChannels(state, action);
        // channels[0].channelType === 'C' &&
        //   findChannelsGroupIdandUpdate(channels[0]);
      }
    );
    builder.addMatcher(
      channelApi.endpoints.editChannel.matchFulfilled,
      (state, action) => {
        const channelObj = action.meta.arg.originalArgs;
        let mediaItem = {};
        if (channelObj?.contentType) {
          mediaItem = {
            mediaID: createUUID(),
            channelID: channelObj.id,
            mimeType: channelObj.contentType,
            contentUrl: `${channelObj.id}.${
              channelObj.contentType.split('/')[1]
            }`,
            contentType: 'image',
            isLoading: false,
            localPath: '',
            storageStatus: 'P',
            messageID: '',
          };
        }
        const newChannel = {
          id: channelObj.id,
          channelName: channelObj.channelName,
          description: channelObj.description,
          avatar: mediaItem,
        };
        state.channels = state.channels.map((channel: channelModel) =>
          channel.id === newChannel.id
            ? { ...channel, ...(newChannel as channelModel) }
            : channel
        );
      }
    );
    builder.addMatcher(
      channelApi.endpoints.getChannelMembers.matchFulfilled,
      (state, action) => {
        const channelData = action.payload;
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

        const modifiedChannel = {
          id: channelData.id,
          members: channelData?.members ?? [],
          avatar: mediaItem,
          membersCount: channelData?.membersCount,
        };

        state.channels = state.channels.map((channel: channelModel) =>
          channel.id === channelData?.id
            ? { ...channel, ...(modifiedChannel as channelModel) }
            : channel
        );
        // TODO: AKSHAY ADD update Thread if channelType is TH
      }
    );
    builder.addMatcher(
      channelApi.endpoints.removeChannelMember.matchFulfilled,
      (state, action) => {
        const channelObj = action.meta.arg.originalArgs;
        const channelData = state.channels.find(
          (channel) => channel.id === channelObj.channelId
        );
        if (channelData) {
          const members = channelData.members;
          if (members) {
            const modifiedMembers = members.filter((member) => {
              return member.user.id !== channelObj.userId;
            });
            state.channels = state.channels.map((channel: channelModel) =>
              channel.id === channelObj?.channelId
                ? {
                    ...channel,
                    members: modifiedMembers,
                    membersCount: modifiedMembers.length,
                  }
                : channel
            );
          }
        }
      }
    );
    builder.addMatcher(
      channelApi.endpoints.makeMemberAsAdmin.matchFulfilled,
      (state, action) => {
        const channelObj = action.meta.arg.originalArgs;
        const channelData = state.channels.find(
          (channel) => channel.id === channelObj.channelId
        );
        if (channelData) {
          const members = channelData.members;
          if (members) {
            const elementsIndex = members.findIndex(
              (member) => member.user.id === channelObj.userId
            );
            const modifiedMembers = [...members];
            modifiedMembers[elementsIndex] = {
              ...modifiedMembers[elementsIndex],
              role: 'admin',
            };
            state.channels = state.channels.map((channel: channelModel) =>
              channel.id === channelObj?.channelId
                ? { ...channel, members: modifiedMembers }
                : channel
            );
            channelSlice.caseReducers.updateChannel(state, action);
          }
        }
      }
    );
    builder.addMatcher(
      channelApi.endpoints.changeChannelAccessType.matchFulfilled,
      (state, action) => {
        let draftChannelData = {
          members: [],
          membersCount: 0,
          accessType: 'ALL',
        };
        const channelObj = action.meta.arg.originalArgs;
        if (channelObj?.accessType === 'PVT') {
          draftChannelData = {
            members: action.payload.members,
            membersCount: action.payload?.membersCount?.count,
            accessType: 'PVT',
          };
        }
        state.channels = state.channels.map((channel: channelModel) =>
          channel.id === channelObj?.channelId
            ? { ...channel, ...draftChannelData, ...channelObj }
            : channel
        );
        channelSlice.caseReducers.updateChannel(state, action);
      }
    );
    builder.addMatcher(
      channelApi.endpoints.leaveChannel.matchFulfilled,
      (state, action) => {
        const channelObj = action.payload;
        const channelData = state.channels.find(
          (channel) => channel.id === channelObj.id
        );
        const members = channelData?.members;
        const modifiedMembers = members?.filter((member) => {
          return member.user.id !== channelObj.userId;
        });
        const newChannel = {
          ...channelObj,
          id: channelData?.id,
          members: modifiedMembers,
          membersCount: modifiedMembers?.length,
        };
        state.channels = state.channels.map((channel: channelModel) =>
          channel.id === newChannel.id ? newChannel : channel
        );
        channelSlice.caseReducers.updateChannel(state, action);
      }
    );
  },
});

export const channelReducer = channelSlice.reducer;

export const {
  addChannel,
  addChannels,
  updateChannel,
  updateChannels,
  updatePageNumber,
  updatePageNumber2,
  updateStartRecord,
  updateEndRecord,
  updateTotalRecord,
  updateTotalChannelUnreadCount,
  filterCustomerGroupId,
} = channelSlice.actions;

export const getChannelState = (rootState: RootState): ChannelState =>
  rootState[CHANNEL_FEATURE_KEY];

export const getAllChannels = createSelector(
  getChannelState,
  (state) => state.channels
);

export const getAllChannelIds = createSelector(getChannelState, (state) =>
  state.channels.map((channel) => {
    return channel.id;
  })
);

export const getChannelById = createSelector(
  getChannelState,
  (_: ChannelState, id: string) => id,
  (state, id) => {
    return state.channels.find((channel) => channel.id === id);
  }
);

export const getChannelsCount = createSelector(
  getChannelState,
  (state) => state.channels.length
);

export const getChannelsById = createSelector(
  getChannelState,
  (_: ChannelState, ids: string[]) => ids,
  (state, ids) => {
    return state.channels.filter((channel) => ids.includes(channel.id));
  }
);

export const getPageNoChannels = createSelector(
  getChannelState,
  (state) => state.page
);

export const totalRecordsStore = createSelector(
  getChannelState,
  (state) => state.totalRecords
);

export const startRecordsStore = createSelector(
  getChannelState,
  (state) => state.startRecord
);

export const filterIdStore = createSelector(
  getChannelState,
  (state) => state.filterId
);

export const endRecordsStore = createSelector(
  getChannelState,
  (state) => state.endRecord
);

export const getTotalCountChannels = createSelector(
  getChannelState,
  (state) => state.unreadCount
);

// TODO: Uncomment once workspace and linkedworkspace operation added

export const getChannelsByRecency = (workspaceId: string) => {
  const workspace = workspacesOperations.getWorkspaceById(workspaceId);
  const principals = linkedWorkspacesOperations.getLinkedWorkspacesById(
    workspace.principals
  );
  const clients = linkedWorkspacesOperations.getLinkedWorkspacesById(
    workspace.clients
  );

  const workspaceChannelIds = workspace.channels;
  const principalsChannelIds = principals
    .map((principal: any) => principal.channels)
    .flat();
  const clientsChannelIds = clients
    .map((client: any) => client.channels)
    .flat();
  const channelIds = [
    ...workspaceChannelIds,
    ...principalsChannelIds,
    ...clientsChannelIds,
  ];
  const channels = getChannelsById(_, channelIds);
  const filteredChannels = channels.filter((channel) => {
    return channel?.workspaceId === workspaceId;
  });
  const sortedChannels = _orderBy(
    filteredChannels,
    [
      (channel: channelModel) => {
        return channel.latestSentMessageTime || '';
      },
      (channel: channelModel) => {
        return channel.latestMessageTime || '';
      },
      (channel: channelModel) => {
        return channel?.updatedDate ? moment(channel.updatedDate) : '';
      },
    ],
    ['desc', 'desc', 'desc']
  );
  return sortedChannels;
};

export const unreadMessegeCountChannel = () => {
  const result = getAllChannels(store.getState());
  let countState = 0;
  if (result) {
    result.map((el) => {
      if (el.unreadMessageCount > 0) {
        countState++;
      }
    });
    updateTotalChannelUnreadCount(countState);
  }
};

export const unreadMessegeCountMyChannels = (data: string[], flag: boolean) => {
  const channels = getAllChannels(store.getState());

  const idChannels = data?.map((id: string) => {
    return channels.find((channel) => channel.id === id);
  });

  let countState = 0;
  idChannels &&
    idChannels.map((el) => {
      if (el?.unreadMessageCount && el?.unreadMessageCount > 0) {
        countState = countState + (el?.unreadMessageCount ?? 0);
      }
    });

  return countState;
};

// TODO: Uncomment once group data operation added

// export const unreadMessegeCountCustomerChannelsHeader = (data) => {
//   const customerChannel = store.getState().groupData.customerChanneslData;
//   const idChannels = Object.keys(customerChannel.entities).map(function (key) {
//     return customerChannel.entities[key];
//   });
//   var countState = 0;
//   idChannels &&
//     idChannels.map((el) => {
//       if (el?.unreadMessageCount > 0) {
//         countState = countState + el?.unreadMessageCount;
//       }
//     });
//   return countState;
// };

// export const unreadMessegeObjectUpdateInTree = async (updateData: any) => {
//   const selectedIdForParent = updateData.customerGroupId ?? updateData.id;
//   const parentObjectId = await findChannelParentId(selectedIdForParent);

//   const group = groupOperations.getCustomerChannelItemById(parentObjectId);
//   if (group) {
//     const groupObjectCopy = _.cloneDeep(group);
//     const groupArray = [groupObjectCopy];

//     const res = await updateCountRecursively(
//       groupArray,
//       updateData.unreadMessageCount,
//       updateData.id
//     );
//     if (res) {
//       dispatch(updateChannelGroup(groupArray[0]));
//     }
//   }
// };

// export async function findChannelParentId(id) {
//   const customerChannel = store.getState().groupData.customerChanneslData;
//   const data = Object.keys(customerChannel.entities).map(function (key) {
//     return customerChannel.entities[key];
//   });
//   const varObj = {
//     flag: false,
//   };
//   const ParentId = [];

//   // looping the Parent Array.
//   let k = 0;
//   while (k < data.length) {
//     const dataa = data[k];
//     if (!varObj.flag) {
//       const res = loopTree(dataa, id, varObj);
//       ParentId.push(res);
//     }
//     k++;
//   }
//   return ParentId[ParentId.length - 1];
// }

// /// adding count in all parent nodes
// async function updateCountRecursively(groupArray, unreadMessageCount, id) {
//   const responsee = await traversedata(groupArray, unreadMessageCount, id);
//   return true;
// }

// async function traversedata(currentdata, addmessagecount, checkid) {
//   if (currentdata.length <= 0) {
//     return { status: false, count: addmessagecount };
//   } else {
//     let j = 0;
//     while (j < currentdata.length) {
//       const currentgroup = currentdata[j];
//       if (currentgroup.channels.length > 0) {
//         const ChannelResults = await findchannel(
//           currentgroup.channels,
//           addmessagecount,
//           checkid
//         );

//         if (ChannelResults.status) {
//           if (currentgroup.unreadMessageCount) {
//             currentgroup.unreadMessageCount += ChannelResults.channelRealCount;
//           } else {
//             currentgroup.unreadMessageCount = ChannelResults.channelRealCount;
//           }
//           return { status: true, count: ChannelResults.channelRealCount };
//         }
//       }
//       if (currentgroup.customerGroups.length > 0) {
//         const response = await traversedata(
//           currentgroup.customerGroups,
//           addmessagecount,
//           checkid
//         );
//         if (response.status) {
//           if (currentgroup.unreadMessageCount) {
//             currentgroup.unreadMessageCount += response.count;
//           } else {
//             currentgroup.unreadMessageCount = response.count;
//           }
//           return response;
//         }
//       }
//       j++;
//     }
//     return { status: false, count: addmessagecount };
//   }
// }

// async function findchannel(channelarr, addmessagecount, id) {
//   for (let j = 0; j < channelarr.length; j++) {
//     if (channelarr[j].id === id) {
//       let channelRealCount;
//       if (channelarr[j].unreadMessageCount) {
//         // getting the exact messege count current
//         channelRealCount = Math.abs(
//           channelarr[j].unreadMessageCount - addmessagecount
//         );
//       } else {
//         channelRealCount = addmessagecount;
//       }
//       channelarr[j].unreadMessageCount = addmessagecount;

//       return { status: true, channelRealCount };
//     }
//   }
//   return false;
// }

// async function loopTree(group, id, varObj, updateChannelData) {
//   const ParentIdArray = [];

//   if (group.isParent) {
//     ParentIdArray.push(group.customerGroupId);
//   }
//   if (group.customerGroupId === id) {
//     varObj.flag = true;

//     if (updateChannelData) {
//       const obj = updateChannelData;
//       group.channels.push(obj);
//     }
//   }
//   if (!varObj.flag) {
//     let i = 0;
//     while (i < group.channels.length) {
//       if (group.channels[i].id === id) {
//         varObj.flag = true;
//         break;
//       }
//       i++;
//     }
//   }

//   if (!varObj.flag) {
//     let j = 0;
//     while (j < group.customerGroups.length) {
//       loopTree(group.customerGroups[j], id, varObj);
//       j++;
//     }
//   }
//   return ParentIdArray[0];
// }

// /// for Decrease Count from tree.
// export async function unreadMessegeObjectDecreaseInTree(updateData) {
//   const parentObjectId = await findChannelParentId(updateData.id);
//   const group = groupOperations.getCustomerChannelItemById(parentObjectId);
//   if (group) {
//     const groupObjectCopy = JSON.parse(JSON.stringify(group));
//     const groupArray = [groupObjectCopy];

//     const res = await decreaseCountRecursively(
//       groupArray,
//       updateData.unreadMessageCount,
//       updateData.id
//     );

//     if (res) {
//       dispatch(updateChannelGroup(groupArray[0]));
//     }
//   }
// }

// async function decreaseCountRecursively(groupArray, unreadMessageCount, id) {
//   const responsee = await traversedataDecrease(
//     groupArray,
//     unreadMessageCount,
//     id
//   );
//   return true;
// }

// async function traversedataDecrease(currentdata, addmessagecount, checkid) {
//   if (currentdata.length <= 0) {
//     return { status: false, count: addmessagecount };
//   } else {
//     let j = 0;
//     while (j < currentdata.length) {
//       const currentgroup = currentdata[j];
//       if (currentgroup.channels.length > 0) {
//         const ChannelResults = await findchannelAndDecrease(
//           currentgroup.channels,
//           checkid
//         );

//         if (ChannelResults.status) {
//           if (currentgroup.unreadMessageCount) {
//             currentgroup.unreadMessageCount -= ChannelResults.channelRealCount;
//           } else {
//             currentgroup.unreadMessageCount = 0;
//           }
//           return { status: true, count: ChannelResults.channelRealCount };
//         }
//       }
//       if (currentgroup.customerGroups.length > 0) {
//         const response = await traversedataDecrease(
//           currentgroup.customerGroups,
//           addmessagecount,
//           checkid
//         );
//         if (response.status) {
//           if (currentgroup.unreadMessageCount) {
//             currentgroup.unreadMessageCount -= response.count;
//           } else {
//             currentgroup.unreadMessageCount = 0;
//           }
//           return response;
//         }
//       }
//       j++;
//     }
//     return { status: false, count: addmessagecount };
//   }
// }

// async function findchannelAndDecrease(channelarr, id) {
//   for (let j = 0; j < channelarr.length; j++) {
//     if (channelarr[j].id === id) {
//       const channelRealCount = channelarr[j].unreadMessageCount;
//       channelarr[j].unreadMessageCount = 0;
//       return { status: true, channelRealCount };
//     }
//   }
//   return false;
// }

// // for adding channel in the respective CustomerGroup
// export async function findChannelsGroupIdandUpdate(updateChannelData) {
//   const parentObjectId = await findChannelParentId(
//     updateChannelData.customerGroupId
//   );
//   const group = groupOperations.getCustomerChannelItemById(parentObjectId);
//   const groupObjectCopy = _.cloneDeep(group);
//   const data = [groupObjectCopy];

//   const varObj = {
//     flag: false,
//   };

//   let k = 0;
//   while (k < data.length) {
//     const dataa = data[k];
//     if (!varObj.flag) {
//       loopTree(
//         dataa,
//         updateChannelData.customerGroupId,
//         varObj,
//         updateChannelData
//       );
//       dispatch(updateChannelGroup(data[0]));
//     }
//     k++;
//   }
// }
