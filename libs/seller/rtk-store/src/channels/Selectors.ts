import _orderBy from 'lodash/orderBy';
// import { workspacesOperations } from '../Workspaces';
// import { linkedWorkspacesOperations } from '../LinkedWorkspaces';
import moment from 'moment';
import { updateTotalChannelUnreadCount } from './ChannelsInfoSlice';
// import { updateChannelGroup } from '../Groups/Operations';
// import { groupOperations } from '../Groups';
import { channelsAdapter } from './ChannelsReducer';
import { dispatch, RootState, store } from '../root';

export const channelsSelectors = channelsAdapter.getSelectors(
  (state: RootState) => state.channelsData
);

export const channelsNativeSelectors = channelsAdapter.getSelectors();

export const getAllChannels = (channels) => {
  if (!channels) {
    channels = store.getState().channelsData;
    // console.log(channels, 'THIS IS MY CHANNEL');
  }
  // console.log(channels, 'THIS IS MY CHANNEL');
  return channelsNativeSelectors.selectAll(channels);
};
export const getAllChannelIds = (channels) => {
  if (!channels) {
    channels = store.getState().channelsData;
  }
  return channelsNativeSelectors.selectIds(channels);
};
export const getChannelById = (id, channels) => {
  if (!channels) {
    channels = store.getState().channelsData;
  }
  return channelsNativeSelectors.selectById(channels, id);
};
export const getChannelsCount = (channels) => {
  if (!channels) {
    channels = store.getState().channelsData;
  }
  return channelsNativeSelectors.selectTotal(channels);
};

export const getChannelsById = (ids, channels) => {
  if (!channels) {
    channels = store.getState().channelsData;
  }

  const idChannels = ids.map((id) => {
    return channelsNativeSelectors.selectById(channels, id);
  });
  return idChannels;
};

// export const getChannelsByRecency = (workspaceId) => {
//   let workspace = workspacesOperations.getWorkspaceById(workspaceId);
//   let principals = linkedWorkspacesOperations.getLinkedWorkspacesById(
//     workspace.principals
//   );
//   let clients = linkedWorkspacesOperations.getLinkedWorkspacesById(
//     workspace.clients
//   );
//   //GET ALL CHANNELS ->
//   // console.log('workspace in recency', workspace, principals, clients);
//   let workspaceChannelIds = workspace.channels;
//   let principalsChannelIds = principals
//     .map((principal) => principal.channels)
//     .flat();
//   let clientsChannelIds = clients.map((client) => client.channels).flat();
//   let channelIds = [
//     ...workspaceChannelIds,
//     ...principalsChannelIds,
//     ...clientsChannelIds,
//   ];
//   // console.log('channelIds in recency', channelIds);
//   let channels = getChannelsById(channelIds);

//   // console.log('channels in recency', channels);

//   let filteredChannels = channels.filter((channel) => {
//     return channel?.workspaceId === workspaceId;
//   });

//   // console.log('filtered channels', filteredChannels);

//   let sortedChannels = _orderBy(
//     filteredChannels,
//     [
//       (channel) => {
//         return channel.latestSentMessageTime || '';
//       },
//       (channel) => {
//         return channel.latestMessageTime || '';
//       },
//       (channel) => {
//         return channel?.updatedDate ? moment(channel.updatedDate) : '';
//       },
//     ],
//     ['desc', 'desc', 'desc']
//   );

//   // console.log('sorted channels', sortedChannels);

//   // // console.log('normal channels', channelsNativeSelectors.selectAll(channels));

//   return sortedChannels;
// };

// export const getPageNoChannels = () =>
//   store.getState().channels.channelsInfo?.page;

// export const totalRecordsStore = () =>
//   store.getState().channels.channelsInfo?.totalRecords;

// export const startRecordsStore = () =>
//   store.getState().channels.channelsInfo?.startRecord;

// export const filterIdStore = () =>
//   store.getState().channels.channelsInfo?.filterId;

// export const endRecordsStore = () =>
//   store.getState().channels.channelsInfo?.endRecord;

// export const getTotalCountChannels = () =>
//   store.getState().channels.channelsInfo?.unreadCount;

export const unreadMessegeCountChannel = () => {
  const result = Object.values(store.getState().channelsData.entities);
  const countState = 0;

  if (result) {
    result.map((el) => {
      if (el.unreadMessageCount > 0) {
        countState++;
      }
    });
    dispatch(updateTotalChannelUnreadCount(countState));
  }
};

export const unreadMessegeCountMyChannels = (data, flag) => {
  const channels = store.getState().channelsData;

  const idChannels = data?.map((id) => {
    return channelsNativeSelectors.selectById(channels, id);
  });

  let countState = 0;
  idChannels &&
    idChannels.map((el) => {
      if (el?.unreadMessageCount > 0) {
        countState = countState + el?.unreadMessageCount;
      }
    });

  return countState;
};

export const unreadMessegeCountCustomerChannelsHeader = (data) => {
  const customerChannel = store.getState().groupData.customerChanneslData;
  const idChannels = Object.keys(customerChannel.entities).map(function (key) {
    return customerChannel.entities[key];
  });
  let countState = 0;
  idChannels &&
    idChannels.map((el) => {
      if (el?.unreadMessageCount > 0) {
        countState = countState + el?.unreadMessageCount;
      }
    });

  return countState;
};

/// updating the object Tree and storing it in redux.
// export const unreadMessegeObjectUpdateInTree = async (updateData) => {
//   const _ = require('lodash');
//   let selectedIdForParent = updateData.customerGroupId ?? updateData.id;
//   var parentObjectId = await findChannelParentId(selectedIdForParent);

//   let group = groupOperations.getCustomerChannelItemById(parentObjectId);
//   if (group) {
//     let groupObjectCopy = _.cloneDeep(group);
//     let groupArray = [groupObjectCopy];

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

/// got the channel parent id here.
export async function findChannelParentId(id) {
  const customerChannel = store.getState().groupData.customerChanneslData;
  const data = Object.keys(customerChannel.entities).map(function (key) {
    return customerChannel.entities[key];
  });
  const varObj = {
    flag: false,
  };
  const ParentId = [];

  // looping the Parent Array.
  let k = 0;
  while (k < data.length) {
    const dataa = data[k];
    if (!varObj.flag) {
      const res = loopTree(dataa, id, varObj);
      ParentId.push(res);
    }
    k++;
  }
  return ParentId[ParentId.length - 1];
}

/// adding count in all parent nodes
async function updateCountRecursively(groupArray, unreadMessageCount, id) {
  const responsee = await traversedata(groupArray, unreadMessageCount, id);
  return true;
}

async function traversedata(currentdata, addmessagecount, checkid) {
  if (currentdata.length <= 0) {
    return { status: false, count: addmessagecount };
  } else {
    let j = 0;
    while (j < currentdata.length) {
      const currentgroup = currentdata[j];
      if (currentgroup.channels.length > 0) {
        const ChannelResults = await findchannel(
          currentgroup.channels,
          addmessagecount,
          checkid
        );

        if (ChannelResults.status) {
          if (currentgroup.unreadMessageCount) {
            currentgroup.unreadMessageCount += ChannelResults.channelRealCount;
          } else {
            currentgroup.unreadMessageCount = ChannelResults.channelRealCount;
          }
          return { status: true, count: ChannelResults.channelRealCount };
        }
      }
      if (currentgroup.customerGroups.length > 0) {
        const response = await traversedata(
          currentgroup.customerGroups,
          addmessagecount,
          checkid
        );
        if (response.status) {
          if (currentgroup.unreadMessageCount) {
            currentgroup.unreadMessageCount += response.count;
          } else {
            currentgroup.unreadMessageCount = response.count;
          }
          return response;
        }
      }
      j++;
    }
    return { status: false, count: addmessagecount };
  }
}

async function findchannel(channelarr, addmessagecount, id) {
  for (let j = 0; j < channelarr.length; j++) {
    if (channelarr[j].id === id) {
      let channelRealCount;
      if (channelarr[j].unreadMessageCount) {
        // getting the exact messege count current
        channelRealCount = Math.abs(
          channelarr[j].unreadMessageCount - addmessagecount
        );
      } else {
        channelRealCount = addmessagecount;
      }
      channelarr[j].unreadMessageCount = addmessagecount;

      return { status: true, channelRealCount };
    }
  }
  return false;
}

async function loopTree(group, id, varObj, updateChannelData) {
  const ParentIdArray = [];

  if (group.isParent) {
    ParentIdArray.push(group.customerGroupId);
  }
  if (group.customerGroupId === id) {
    varObj.flag = true;

    if (updateChannelData) {
      const obj = updateChannelData;
      group.channels.push(obj);
    }
  }
  if (!varObj.flag) {
    let i = 0;
    while (i < group.channels.length) {
      if (group.channels[i].id === id) {
        varObj.flag = true;
        break;
      }
      i++;
    }
  }

  if (!varObj.flag) {
    let j = 0;
    while (j < group.customerGroups.length) {
      loopTree(group.customerGroups[j], id, varObj);
      j++;
    }
  }
  return ParentIdArray[0];
}

/// for Decrease Count from tree.
// export async function unreadMessegeObjectDecreaseInTree(updateData) {
//   var parentObjectId = await findChannelParentId(updateData.id);
//   let group = groupOperations.getCustomerChannelItemById(parentObjectId);
//   if (group) {
//     let groupObjectCopy = JSON.parse(JSON.stringify(group));
//     let groupArray = [groupObjectCopy];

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

async function decreaseCountRecursively(groupArray, unreadMessageCount, id) {
  const responsee = await traversedataDecrease(
    groupArray,
    unreadMessageCount,
    id
  );
  return true;
}

async function traversedataDecrease(currentdata, addmessagecount, checkid) {
  if (currentdata.length <= 0) {
    return { status: false, count: addmessagecount };
  } else {
    let j = 0;
    while (j < currentdata.length) {
      const currentgroup = currentdata[j];
      if (currentgroup.channels.length > 0) {
        const ChannelResults = await findchannelAndDecrease(
          currentgroup.channels,
          checkid
        );

        if (ChannelResults.status) {
          if (currentgroup.unreadMessageCount) {
            currentgroup.unreadMessageCount -= ChannelResults.channelRealCount;
          } else {
            currentgroup.unreadMessageCount = 0;
          }
          return { status: true, count: ChannelResults.channelRealCount };
        }
      }
      if (currentgroup.customerGroups.length > 0) {
        const response = await traversedataDecrease(
          currentgroup.customerGroups,
          addmessagecount,
          checkid
        );
        if (response.status) {
          if (currentgroup.unreadMessageCount) {
            currentgroup.unreadMessageCount -= response.count;
          } else {
            currentgroup.unreadMessageCount = 0;
          }
          return response;
        }
      }
      j++;
    }
    return { status: false, count: addmessagecount };
  }
}

async function findchannelAndDecrease(channelarr, id) {
  for (let j = 0; j < channelarr.length; j++) {
    if (channelarr[j].id === id) {
      const channelRealCount = channelarr[j].unreadMessageCount;
      channelarr[j].unreadMessageCount = 0;
      return { status: true, channelRealCount };
    }
  }
  return false;
}

// for adding channel in the respective CustomerGroup
// export async function findChannelsGroupIdandUpdate(updateChannelData) {
//   const _ = require('lodash');
//   var parentObjectId = await findChannelParentId(
//     updateChannelData.customerGroupId
//   );
//   let group = groupOperations.getCustomerChannelItemById(parentObjectId);
//   let groupObjectCopy = _.cloneDeep(group);
//   let data = [groupObjectCopy];

//   let varObj = {
//     flag: false,
//   };

//   let k = 0;
//   while (k < data.length) {
//     let dataa = data[k];
//     if (!varObj.flag) {
//       loopTree(
//         dataa,
//         updateChannelData.customerGroupId,
//         varObj,
//         updateChannelData
//       );
//       //dispatch(updateChannelGroup(data[0]));
//     }
//     k++;
//   }
// }
