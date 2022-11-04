// @ts-nocheck
import { Api } from '../api/axios-api';
import {
  getThreadsSuccess,
  getThreadsFailed,
  updateThreads,
  updateThread,
} from './ThreadsSlice';
// import { sessionOperations } from '../Session';
// import {
//   createUUID,
//   bugsnagService,
//   ThreadTypesEnum,
// } from '@zonofi/seller-helpers';
import { initializeChannel } from '../channels/Utils';
// import { AlertMessage } from '@zonofi/seller-components';
import { isArray } from 'lodash';
import { getTotalRecordsThreads, unreadMessegeCountThread } from './Selectors';
import { threadOperations } from '.';
// import { linkedWorkspacesOperations } from '../LinkedWorkspaces';
import { unreadMessegeCountChannel } from '../channels/Selectors';
import { updateChannel } from '../channels/ChannelsReducer';
import { channelsOperations } from '../channels';
import { store } from '../root';
// import { pubnubOperations } from '../Pubnub';

export const getThreadsFromServer = (payload) => async (dispatch) => {
  const page = payload === undefined ? 1 : payload.page;
  const totalRecords = await getTotalRecordsThreads();
  const stopApiCall = Math.ceil(totalRecords ?? 20 / 20);

  try {
    if (page <= stopApiCall) {
      // dispatch(
      //   sessionOperations.writeSessionData({
      //     param: 'isThreadsFetching',
      //     value: true,
      //   })
      // );
      const response = await Api.get(
        `channels/threads?pageNo=${page}&pageSize=11`
      );
      if (response) {
        const threads = response.data.records;
        dispatch(
          threadOperations.updateTotalThreadRecordCount(
            response?.data.totalRecords[0].count
          )
        );
        const records = [];
        threads.map((el) => {
          records.push({
            ...el,
            unreadMessageCount: el.unreadMessegeCountChannel
              ? el.unreadMessegeCountChannel
              : 0,
          });
        });

        if (records.length > 0) {
          dispatch(getThreadsSuccess({ threads: records }));
          //@ts-ignore
          //dispatch(pubnubOperations.updateHistoryUnreadCount());
        }
        unreadMessegeCountChannel();
        unreadMessegeCountThread();
        return threads;
      }
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // AlertMessage(
      //   'ERROR',
      //   'Something went wrong, Please try after some time.'
      // );
      // bugsnagService.notify({
      //   error: 'Error in getting threads',
      // });
      dispatch(getThreadsFailed(err.toString()));
      console.log(err);
    }
  }
};

export const addThreadMembers = (payload) => async (dispatch) => {
  const { channelObj, linkTo } = payload;

  try {
    const response = await Api.post('channel/addMember', channelObj);

    if (response) {
      const threadMembers = response.data;
      const selectId =
        channelObj.channelSubType === ThreadTypesEnum.IssueThread
          ? channelObj.channelId
          : threadMembers.channelId;
      //@ts-ignore
      const threadData = threadOperations.getThreadsById(selectId);

      const members =
        channelObj.channelSubType === ThreadTypesEnum.IssueThread
          ? //@ts-ignore
            [...threadData.members, ...threadMembers.members]
          : [...threadMembers.members];

      const thread =
        channelObj.channelSubType === ThreadTypesEnum.IssueThread
          ? {
              ...threadData,
              channelID: threadMembers.channelId,
              members,
              membersCount: { count: threadMembers.membersCount.count },
            }
          : {
              id: threadMembers.channelId,
              channelID: threadMembers.channelId,
              members,
              membersCount: { count: threadMembers.membersCount.count },
            };

      if (channelObj.channelSubType === ThreadTypesEnum.IssueThread) {
        //@ts-ignore
        dispatch(threadOperations.updateThread(thread));
      } else if (
        channelObj.channelSubType === ThreadTypesEnum.SingleThread ||
        channelObj.channelSubType === ThreadTypesEnum.GroupThread
      ) {
        if (response) {
          if (channelObj.channelId !== thread.id) {
            if (!threadData) {
              const getThread = await dispatch(
                threadOperations.getThreadById({
                  id: thread.id,
                })
              );

              const record = {
                ...getThread.data,
                membersCount: thread.membersCount,
              };

              if (record) {
                dispatch(updateThread(record));
              }

              console.log(getThread);
            } else {
              //@ts-ignore
              dispatch(threadOperations.updateThread(thread));
            }

            linkTo(`/admin/threads/chat?threadChannelID=${thread.id}`);
          }
        }
      }
    }

    // return record;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // AlertMessage(
      //   'ERROR',
      //   'Something went wrong, Please try after some time.'
      // );
      // bugsnagService.notify({ error: 'Error in add member to channel' });
      console.log(err);
    }
  }
};

export const getThreadById = (payload) => async (dispatch) => {
  const {
    id,
    unreadMessageCount,
    messageType,
    messageSubType,
    textMessage,
    latestMessageTime,
  } = payload;
  const userWorkspaceId = store.getState().workspace.workspace.id;

  try {
    const response = await Api.get(`channel/${id}`);

    if (response) {
      const channelData = response?.data;
      const record = {
        ...response.data,
        unreadMessageCount: unreadMessageCount,
        membersCount: channelData?.membersCount,
      };

      const channelTypesArray = ['T', 'C', 'P'];
      if (record.channelType === ThreadTypesEnum.Thread) {
        const records = {
          ...record,
          textMessage: textMessage,
          latestMessageTime: latestMessageTime,
        };
        dispatch(updateThread(records));
        if (messageType === 'CLMC' && messageSubType === 'CLMA') {
          const linkThread = `/admin/threads/chat?threadChannelID=${record.id}`;
          // AlertMessage(
          //   'Information',
          //   `New thread ${record.channelName} is created`,
          //   false,
          //   15000,
          //   true,
          //   linkThread
          // );
        }
      } else if (
        record.workspaceId === userWorkspaceId &&
        channelTypesArray.includes(record.channelType)
      ) {
        dispatch(updateChannel(record));
        unreadMessegeCountChannel();
        if (record.channelType === 'C') {
          const updateDataChannel = {
            ...payload,
            customerGroupId: channelData.customerGroupId,
          };
          dispatch(
            channelsOperations.unreadMessegeObjectUpdateInTree(
              updateDataChannel
            )
          );
        }
      }
    }
    return response;
  } catch (err) {
    console.log(err);
  }
};

export const updateRecentlyViewedChannelInThreads =
  (payload) => async (dispatch) => {
    // const thread = payload;
    // try {
    //   dispatch(updateThreads(thread));
    // } catch (err) {
    //   bugsnagService.notify({
    //     error: 'Error in update recently viewed channel in workspace',
    //   });
    //   console.log('error in updateRecentlyViewedChannelInWorkspace ', err);
    // }
  };

export const updateThreadRecords = (payload) => async (dispatch) => {
  const threads = payload;
  try {
    if (isArray(threads)) {
      const threadRecordUpdate = [];
      threads.map((record) => {
        console.log(record.channelType, 'recc');

        const objThread = getThreadObjFromThreadRecord(record);

        threadRecordUpdate.push({ ...objThread, id: record.id });
        return record.id;
      });

      if (threadRecordUpdate.length > 0) {
        dispatch(threadOperations.addThreads(threads[0]));
      }
    } else {
      dispatch(threadOperations.addThreads(threads));
    }
  } catch (err) {
    console.log('error in update thread ', err);
  }
};

export const getMemberSearch = (payload) => async (dispatch) => {
  const { threadSearch, workspaceId } = payload;

  console.log(threadSearch, ' 1 query', workspaceId);
  try {
    const response = await Api.get(
      `channels/threads/search/${workspaceId}?searchKey=${threadSearch}`
    );
    if (response) {
      return response.data;
    }
  } catch (err) {
    // console.log(err, '3 err');
    // console.log(err);
  }
};

export const createSingleThread = (payload) => async (dispatch) => {
  const { workspaceId, userss, linkTo, setThreadSearch } = payload;

  try {
    const response = await Api.post(
      `channels/threads/createSingleThread/${workspaceId}`,
      userss
    );

    const record = {
      ...response.data,
      id: response.data.channelId,
      membersCount: { count: response.data.membersCount },
      accessType: 'PVT',
    };
    const threads = [record];

    if (response.status === 200) {
      dispatch(getThreadsSuccess({ threads }));
      setThreadSearch('');
      linkTo(`/admin/threads/chat?threadChannelID=${record?.channelId}`);
    }
  } catch (err) {
    setThreadSearch('');
    // console.log('error fcm  api', err);
  }
};

export const getThreadObjFromThreadRecord = (record) => {
  let mediaObj = {};
  if (record?.contentType) {
    mediaObj = {
      channelID: record.id,
      mediaID: createUUID(),
      mimeType: record?.contentType ?? '',
      contentUrl: `${record.id}.${record?.contentType.split('/')[1]}`,
      contentType: 'image',
      isLoading: false,
      localPath: '',
      storageStatus: 'P',
      messageID: '',
    };
  }
  const channelObj = initializeChannel(record);
  return {
    ...channelObj,
    avatar: mediaObj,
    threadsId: record.id,
  };
};

export const updateUnreadMessageCountsThreads =
  (payload) => async (dispatch) => {
    const unreadMessageCounts = payload;
    console.log('in update unread message counts', unreadMessageCounts);
    try {
      const threads = [];
      Object.entries(unreadMessageCounts).forEach(([key, value]) => {
        if (value) {
          threads.push({
            id: key,
            unreadMessageCount: value,
          });
        }
      });

      dispatch(updateThreads(threads));
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        // AlertMessage(
        //   'ERROR',
        //   'Something went wrong, Please try after some time.'
        // );
        // bugsnagService.notify({ error: 'Error in updating unread msg count' });
        console.log(err);
      }
    }
  };

export const makeMemberAsAdmin = (payload) => async (dispatch) => {
  const { channelObj } = payload;
  try {
    const response = await Api.post('channelmember/role', channelObj);
    //@ts-ignore
    const threadData = threadOperations.getThreadsById(channelObj.channelId);

    //@ts-ignore
    const members = threadData.members;
    const elementsIndex = members.findIndex(
      (member) => member.user.id === channelObj.userId
    );
    const modifiedMembers = [...members];
    modifiedMembers[elementsIndex] = {
      ...modifiedMembers[elementsIndex],
      role: 'admin',
    };
    const thread = {
      id: threadData.id,
      members: modifiedMembers,
    };
    //@ts-ignore
    dispatch(threadOperations.updateThread(thread));
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // AlertMessage(
      //   'ERROR',
      //   'Something went wrong, Please try after some time.'
      // );
      // bugsnagService.notify({
      //   error: 'Error in making member as admin for channel',
      // });
      console.log(err);
    }
  }
};

export const removeThreadMember = (payload) => async (dispatch) => {
  const { userId, channelId } = payload;
  try {
    const response = await Api.delete(
      `channelmember/remove/${userId}?channelId=${channelId}`
    );

    if (response.status === 200) {
      //@ts-ignore
      const threadData = threadOperations.getThreadsById(channelId);
      //@ts-ignore
      const members = threadData.members;
      const modifiedMembers = members.filter((member) => {
        return member.user.id !== userId;
      });
      const thread = {
        id: threadData.id,
        members: modifiedMembers,
        membersCount: { count: modifiedMembers.length },
      };
      //@ts-ignore
      dispatch(threadOperations.updateThread(thread));
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // AlertMessage(
      //   'ERROR',
      //   'Something went wrong, Please try after some time.'
      // );
      // bugsnagService.notify({ error: 'Error in removing member in channel' });
      console.log(err);
    }
  }
};
//@ts-ignore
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
      const thread = {
        id: channelObj.channelId,
        channelName: channelObj.channelName,
        description: channelObj.description,
        avatar: mediaItem,
      };
      //@ts-ignore
      dispatch(threadOperations.updateThread(thread));
    }
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // AlertMessage(
      //   'ERROR',
      //   'Something went wrong, Please try after some time.'
      // );
      // bugsnagService.notify({ error: 'Error in edit channel' });
      console.log(err);
    }
  }
};

export const leaveThread = (payload) => async (dispatch) => {
  const { channelObj } = payload;

  try {
    const response = await Api.post(
      `channels/member/leaveChannel/${channelObj.channelId}/${channelObj.userId}`
    );

    if (response.status === 200) {
      //@ts-ignore
      const threadData = threadOperations.getThreadsById(channelObj.channelId);
      //@ts-ignore
      const members = threadData.members;
      const modifiedMembers = members.filter((member) => {
        return member.user.id !== channelObj.userId;
      });
      const thread = {
        id: threadData.id,
        members: modifiedMembers,
      };
      //@ts-ignore
      dispatch(threadOperations.updateThread(thread));
    } else if (response.status === 422) {
      // AlertMessage('ERROR', `${response.data.message}`);
    } else {
      //@ts-ignore
      // const linkedWorkspaces =
      //   linkedWorkspacesOperations.getLinkedWorkspaceById(
      //     channelObj.linkedWorkspaceId
      //   );
      // const channels = linkedWorkspaces?.channels.filter((id) => {
      //   return id !== channelObj.channelId;
      // });
      // const modifiedLinkedWorkspaces = {
      //   ...linkedWorkspaces,
      //   channels,
      // };
      // dispatch(
      //   linkedWorkspacesOperations.updateLinkedWorkspace(
      //     modifiedLinkedWorkspaces
      //   )
      // );
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      // AlertMessage(
      //   'ERROR',
      //   'Something went wrong, Please try after some time.'
      // );
      // bugsnagService.notify({ error: 'Error in member leaving from channel' });
      console.log(err);
    }
  }
};
