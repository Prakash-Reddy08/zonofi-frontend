// import * as channelsOperations from '../channels';
import { Channel, getChannelById, updateChannel } from '../channels';
import _difference from 'lodash/difference';
// import { mediaOperations } from '../Media';
// import { threadOperations } from '../Threads';
import {
  unreadMessegeCountChannel,
  unreadMessegeObjectUpdateInTree,
} from '../channels/Selectors';
import { getUserData } from '../auth';
import { dispatch, store } from '../root';
import { ThreadTypesEnum } from '@zonofi/shared';
import { addMessages, removeMessages, updateMessages } from './MessagesSlice';
import { getMessageIdsByChannelID } from './Selectors';
// import {
//   getThreadSorted,
//   unreadMessegeCountThread,
// } from '../Threads/Selectors';

export const addChannelMessages = (payload: any) => {
  console.log('in add channel message', payload);

  const { channelID, messages, updateCount, channelMsgType } = payload;

  let messagesObj;
  if (messages[0]?.oldMsgId && messages[0]?.data?.channelType !== 'TH') {
    messagesObj = [{ ...messages[0], _id: messages[0]?.oldMsgId }];
  } else {
    messagesObj = [{ ...messages[0] }];
  }
  const latestMessage = messagesObj[0];
  const valiDateItem =
    latestMessage?.data?.channelType ??
    latestMessage?.data.items[0].channelType;
  const channeltype = channelMsgType ?? valiDateItem;
  const threadUpdateId = latestMessage?.data.channelId;
  const threadSubtype = latestMessage?.data.channelSubType;
  const threadDescription = latestMessage?.data.description;

  const userId = getUserData(store?.getState());
  const channelIdMessege = threadUpdateId ?? channelID;
  const data =
    channeltype == ThreadTypesEnum.Thread
      ? //@ts-ignore
        threadOperations.getThreadsById(channelID)
      : getChannelById(channelID);

  const latestSentMessageTime =
    latestMessage.senderID === userId ? latestMessage.createdAt : null;

  //@ts-ignore
  const oldUnreadMessageCount = data?.unreadMessageCount ?? 0;

  const updateData: any = {
    id: channelIdMessege,
    latestMessageTime: latestMessage.createdAt,
    latestSentMessageTime,
    latestMessageId: latestMessage._id,
    unreadMessageCount: updateCount
      ? oldUnreadMessageCount + 1
      : oldUnreadMessageCount,
  };

  messages.map((message: any) => {
    if (message.contentType === 'image' || message.contentType === 'document') {
      // downloadMedia(this.msg, this.notification.shouldNotify);
      const media = [...message.data.items];
      const mediaIDs = message.data.items.map((item: any) => item.mediaID);
      message.data.items = mediaIDs;
      // dispatch(mediaOperations.updateMediaItems(media));
    }
  });

  if (latestMessage.threadId) {
    dispatch(
      updateMessages({
        channelID: channelIdMessege,
        messages: messagesObj,
        userId,
      })
    );
  } else {
    dispatch(
      addMessages({
        channelID: channelIdMessege,
        messages: messagesObj,
        userId,
      })
    );
  }

  const record = {
    id: channelIdMessege,
    latestSentMessageTime,
    latestMessageId: latestMessage._id,
    textMessage:
      latestMessage.contentType === 'text'
        ? latestMessage.text
        : latestMessage.contentType,
    latestMessageTime: `${latestMessage.createdAt} `,
  };
  if (channeltype === ThreadTypesEnum.Thread) {
    //@ts-ignore
    const thread = threadOperations.getThreadsById(updateData.id);
    if (latestMessage.messageType === 'CLMC') {
      // const getThread = await dispatch(
      //   threadOperations.getThreadById({
      //     id: updateData.id,
      //     unreadMessageCount: 0,
      //     messageType: latestMessage.messageType,
      //     messageSubType: latestMessage.messageSubType,
      //     textMessage:
      //       latestMessage.contentType === 'text'
      //         ? latestMessage.text
      //         : latestMessage.contentType,
      //     latestMessageTime: `${latestMessage.createdAt} `,
      //   })
      //);
      //@ts-ignore
      // dispatch(threadOperations.updateThread(record));
    } else if (thread) {
      const threadObj = {
        ...updateData,
        //@ts-ignore
        description: threadDescription ?? thread.description,
        textMessage:
          latestMessage.contentType === 'text'
            ? latestMessage.text
            : latestMessage.contentType,
        latestMessageTime: `${latestMessage.createdAt} `,
      };
      //@ts-ignore
      // dispatch(threadOperations.updateThread(threadObj));
    } else {
      // dispatch(
      //   threadOperations.getThreadById({
      //     id: updateData.id,
      //     unreadMessageCount: updateData.unreadMessageCount,
      //   })
      // );
    }
    //unreadMessegeCountThread();
    // getThreadSorted();
    // } else {
    //   if (latestMessage.messageType === 'CLMC') {
    //     // const getChannel = await dispatch(
    //     //   threadOperations.getThreadById({
    //     //     id: updateData.id,
    //     //     unreadMessageCount: 0,
    //     //   })
    //     // );
    //   }

    dispatch(updateChannel(updateData));
    unreadMessegeCountChannel();
    const channel = getChannelById(updateData.id);
    if (channel) {
      const updateDataChannel = {
        ...updateData,
        customerGroupId: channel.customerGroupId,
      };
      unreadMessegeObjectUpdateInTree(updateDataChannel);
    }
  }
  // Analytics.track('otp_verified', {mobile: payload.mobile});
};

export const removeChannelMessages =
  (payload: any) => async (dispatch: any) => {
    console.log('in remove channel  message', payload);
    try {
      const { channelID, ids } = payload;

      const channel = getChannelById(channelID);
      //@ts-ignore
      const thread = threadOperations.getThreadsById(channelID);
      const channelMessageIds = getMessageIdsByChannelID(channelID);
      const removeMessageIds = ids;

      const userId = getUserData(store?.getState());

      console.log('remove hello', 1);
      console.log('remove messages 1', channelMessageIds, removeMessageIds);
      const finalMessageIds = _difference(channelMessageIds, removeMessageIds);
      // sendMessages([message]);

      const updateChannelDataNoLength: Channel = {
        id: channelID,
        accessType: '',
        channelName: '',
        createdDate: '',
        description: '',
        isDefault: false,
        linkedWorkspaceId: '',
        membersCount: 0,
        ownerId: '',
        unreadMessageCount: 0,
        updatedBy: null,
        updatedDate: '',
        workspaceId: '',
        customerGroupId: '',
        parentChannelId: null,
        appId: '',
        channelType: '',
      };

      if (finalMessageIds.length) {
        const updateChannelData: Channel = {
          id: channelID,
          accessType: '',
          channelName: '',
          createdDate: '',
          description: '',
          isDefault: false,
          linkedWorkspaceId: '',
          membersCount: 0,
          ownerId: '',
          unreadMessageCount: 0,
          updatedBy: null,
          updatedDate: '',
          workspaceId: '',
          customerGroupId: '',
          parentChannelId: null,
          appId: '',
          channelType: '',
        };
        if (channel && finalMessageIds[0] !== channel.latestMessageId) {
          dispatch(updateChannel(updateChannelData));
        } else if (thread && finalMessageIds[0] !== thread.latestMessageId) {
          //@ts-ignore
          dispatch(threadOperations.updateThread(updateChannelData));
        } else {
          if (thread && !channel) {
            //@ts-ignore
            dispatch(threadOperations.updateThread(updateChannelDataNoLength));
          } else {
            dispatch(updateChannel(updateChannelDataNoLength));
          }
        }
      } else {
        if (thread && !channel) {
          //@ts-ignore
          dispatch(threadOperations.updateThread(updateChannelDataNoLength));
        } else {
          //@ts-ignore
          dispatch(channelsOperations.updateChannel(updateChannelDataNoLength));
        }
      }

      dispatch(
        removeMessages({
          channelID,
          ids: removeMessageIds,
          userId,
        })
      );

      // Analytics.track('otp_verified', {mobile: payload.mobile});
    } catch (err) {
      // dispatch(getGroupsFailed(err.toString()));

      console.log(err);
    }
  };

export const deleteChannelMessagesFromUI =
  (payload: any) => async (dispatch: any) => {
    console.log('in remove channel  message from UI', payload);
    try {
      const { channelID, messagesMap, deleteForEveryone } = payload;
      const userId = getUserData(store?.getState());

      const deleteMsgType = 'DEL2';

      for (const [key, value] of Object.entries(messagesMap)) {
        console.log('delete in loop', key, value);
        //@ts-ignore
        const msg = { ...value };
        msg.storageStatus = deleteMsgType;
        msg.status = 'toBeSent';
        msg.channelType = msg.data.channelType;
        messagesMap[key] = msg;
      }

      if (deleteMsgType === 'DEL2') {
        dispatch(
          updateMessages({
            channelID,
            messages: Object.values(messagesMap),
            userId,
          })
        );
      }
    } catch (err) {
      // dispatch(getGroupsFailed(err.toString()));
      console.log(err);
    }
  };

export const resetMessageCount = (payload: any) => async (dispatch: any) => {
  console.log('in reset message count', payload);
  try {
    const { channelID } = payload;

    const channelReset = channelsOperations.getChannelById(channelID);
    //@ts-ignore
    const threadReset = threadOperations.getThreadsById(channelID);

    // const channel = channelsOperations.getChannelById(channelID);

    const updateChannelData = {
      id: channelID,
      unreadMessageCount: 0,
    };

    if (channelReset) {
      //@ts-ignore
      dispatch(channelsOperations.updateChannel(updateChannelData));
    }
    if (threadReset) {
      //@ts-ignore
      dispatch(threadOperations.updateThread(updateChannelData));
    }

    // Analytics.track('otp_verified', {mobile: payload.mobile});
  } catch (err) {
    // dispatch(getGroupsFailed(err.toString()));
    console.log(err);
  }
};
