import { channelsAdapter } from './ChannelsSlice';
import { dispatch, store } from '../../root/ReduxStore';
import _orderBy from 'lodash/orderBy';
import { workspacesOperations } from '../Workspaces';
import { linkedWorkspacesOperations } from '../LinkedWorkspaces';
import moment from 'moment';
import { updateTotalChannelUnreadCount } from './ChannelsInfoSlice';
import { updateChannelGroup } from '../Groups/Operations';
import { groupOperations } from '../Groups';

export const channelsSelectors = channelsAdapter.getSelectors(
  //@ts-ignore
  (state) => state.channels
);

export const channelsNativeSelectors = channelsAdapter.getSelectors();

export const getAllChannels = (channels) => {
  if (!channels) {
    channels = store.getState().channelsData.channels;
    console.log(channels, 'THIS IS MY CHANNEL');
  }
  console.log(channels, 'THIS IS MY CHANNEL');
  return channelsNativeSelectors.selectAll(channels);
};
export const getAllChannelIds = (channels) => {
  if (!channels) {
    channels = store.getState().channelsData.channels;
  }
  return channelsNativeSelectors.selectIds(channels);
};
export const getChannelById = (id, channels) => {
  if (!channels) {
    channels = store.getState().channelsData.channels;
  }
  return channelsNativeSelectors.selectById(channels, id);
};
export const getChannelsCount = (channels) => {
  if (!channels) {
    channels = store.getState().channelsData.channels;
  }
  return channelsNativeSelectors.selectTotal(channels);
};

export const getChannelsById = (ids, channels) => {
  if (!channels) {
    channels = store.getState().channelsData.channels;
  }

  const idChannels = ids.map((id) => {
    return channelsNativeSelectors.selectById(channels, id);
  });
  return idChannels;
};

export const getChannelsByRecency = (workspaceId) => {
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(workspaceId);
  //@ts-ignore
  const principals = linkedWorkspacesOperations.getLinkedWorkspacesById(
    workspace.principals
  );
  //@ts-ignore
  const clients = linkedWorkspacesOperations.getLinkedWorkspacesById(
    workspace.clients
  );
  //GET ALL CHANNELS ->
  console.log('workspace in recency', workspace, principals, clients);
  const workspaceChannelIds = workspace.channels;
  const principalsChannelIds = principals
    .map((principal) => principal.channels)
    .flat();
  const clientsChannelIds = clients.map((client) => client.channels).flat();
  const channelIds = [
    ...workspaceChannelIds,
    ...principalsChannelIds,
    ...clientsChannelIds
  ];
  console.log('channelIds in recency', channelIds);
  //@ts-ignore
  const channels = getChannelsById(channelIds);

  console.log('channels in recency', channels);

  const filteredChannels = channels.filter((channel) => {
    return channel?.workspaceId === workspaceId;
  });

  console.log('filtered channels', filteredChannels);

  const sortedChannels = _orderBy(
    filteredChannels,
    [
      (channel) => {
        return channel.latestSentMessageTime || '';
      },
      (channel) => {
        return channel.latestMessageTime || '';
      },
      (channel) => {
        return channel?.updatedDate ? moment(channel.updatedDate) : '';
      }
    ],
    ['desc', 'desc', 'desc']
  );

  console.log('sorted channels', sortedChannels);
  return sortedChannels;
};

export const getPageNoChannels = () =>
  store.getState().channelsData.channelsInfo.page;

export const totalRecordsStore = () =>
  store.getState().channelsData.channelsInfo.totalRecords;

export const startRecordsStore = () =>
  store.getState().channelsData.channelsInfo.startRecord;

export const filterIdStore = () =>
  store.getState().channelsData.channelsInfo.filterId;

export const endRecordsStore = () =>
  store.getState().channelsData.channelsInfo.endRecord;

export const getTotalCountChannels = () =>
  store.getState().channelsData.channelsInfo.unreadCount;

export const unreadMessegeCountChannel = () => {
  const result = Object.values(store.getState().channelsData.channels.entities);
  let countState = 0;

  if (result) {
    result.map((el) => {
      //@ts-ignore
      if (el.unreadMessageCount > 0) {
        countState++;
      }
    });
    dispatch(updateTotalChannelUnreadCount(countState));
  }
};

export const unreadMessegeCountMyChannels = (data, flag) => {
  const channels = store.getState().channelsData.channels;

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
export const unreadMessegeObjectUpdateInTree = async (updateData) => {
  const _ = require('lodash');
  const selectedIdForParent = updateData.customerGroupId ?? updateData.id;
  const parentObjectId = await findChannelParentId(selectedIdForParent);

  const group = groupOperations.getCustomerChannelItemById(parentObjectId);
  if (group) {
    const groupObjectCopy = _.cloneDeep(group);
    const groupArray = [groupObjectCopy];

    const res = await updateCountRecursively(
      groupArray,
      updateData.unreadMessageCount,
      updateData.id
    );
    if (res) {
      dispatch(updateChannelGroup(groupArray[0]));
    }
  }
};

/// got the channel parent id here.
export async function findChannelParentId(id) {
  const customerChannel = store.getState().groupData.customerChanneslData;
  const data = Object.keys(customerChannel.entities).map(function (key) {
    return customerChannel.entities[key];
  });
  const varObj = {
    flag: false
  };
  const ParentId = [];

  // looping the Parent Array.
  let k = 0;
  while (k < data.length) {
    const dataa = data[k];
    if (!varObj.flag) {
      //@ts-ignore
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

        //@ts-ignore
        if (ChannelResults.status) {
          if (currentgroup.unreadMessageCount) {
            //@ts-ignore
            currentgroup.unreadMessageCount += ChannelResults.channelRealCount;
          } else {
            //@ts-ignore
            currentgroup.unreadMessageCount = ChannelResults.channelRealCount;
          }
          //@ts-ignore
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
      //@ts-ignore
      loopTree(group.customerGroups[j], id, varObj);
      j++;
    }
  }
  return ParentIdArray[0];
}

/// for Decrease Count from tree.
export async function unreadMessegeObjectDecreaseInTree(updateData) {
  const parentObjectId = await findChannelParentId(updateData.id);
  const group = groupOperations.getCustomerChannelItemById(parentObjectId);
  if (group) {
    const groupObjectCopy = JSON.parse(JSON.stringify(group));
    const groupArray = [groupObjectCopy];

    const res = await decreaseCountRecursively(
      groupArray,
      updateData.unreadMessageCount,
      updateData.id
    );

    if (res) {
      dispatch(updateChannelGroup(groupArray[0]));
    }
  }
}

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

        //@ts-ignore
        if (ChannelResults.status) {
          if (currentgroup.unreadMessageCount) {
            //@ts-ignore
            currentgroup.unreadMessageCount -= ChannelResults.channelRealCount;
          } else {
            currentgroup.unreadMessageCount = 0;
          }
          //@ts-ignore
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
export async function findChannelsGroupIdandUpdate(updateChannelData) {
  const _ = require('lodash');
  const parentObjectId = await findChannelParentId(
    updateChannelData.customerGroupId
  );
  const group = groupOperations.getCustomerChannelItemById(parentObjectId);
  const groupObjectCopy = _.cloneDeep(group);
  const data = [groupObjectCopy];

  const varObj = {
    flag: false
  };

  let k = 0;
  while (k < data.length) {
    const dataa = data[k];
    if (!varObj.flag) {
      loopTree(
        dataa,
        updateChannelData.customerGroupId,
        varObj,
        updateChannelData
      );
      dispatch(updateChannelGroup(data[0]));
    }
    k++;
  }
}
