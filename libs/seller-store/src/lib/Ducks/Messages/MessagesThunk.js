import axios from 'axios';
import Config from 'react-native-config';
// import {Analytics} from '../../../Config/bugSnagConfig';
import { Platform } from 'react-native';
import { messagesCRUD } from './Adapter';
import { channelsOperations } from '../Channels';
// import {store} from '../../../App';
// import {sendMessages} from '../../../Pubnub/PubnubService';
import { userOperations } from '../User';
import { messagesOperations } from '.';
// import {addMessages, updateMessages} from '.';
import _difference from 'lodash/difference';
import { mediaOperations } from '../Media';
import { bugsnagService } from '../../../Bugsnag/BugsnagService';
import { threadOperations } from '../Threads';
// import {sendMessages} from 'Pubnub/PubnubService';
import { ThreadTypesEnum } from '../../../Utils/enum-types';
import {
  unreadMessegeCountChannel,
  unreadMessegeObjectUpdateInTree,
} from '../Channels/Selectors';
import {
  getThreadSorted,
  unreadMessegeCountThread,
} from '../Threads/Selectors';

export const addChannelMessages = (payload) => async (dispatch) => {
  console.log('in add channel message', payload);

  try {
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

    const userId = userOperations.getUser().id;
    const channelIdMessege = threadUpdateId ?? channelID;
    const data =
      channeltype == ThreadTypesEnum.Thread
        ? threadOperations.getThreadsById(channelID)
        : channelsOperations.getChannelById(channelID);

    let latestSentMessageTime =
      latestMessage.senderID === userId ? latestMessage.createdAt : null;

    const oldUnreadMessageCount = data?.unreadMessageCount ?? 0;

    const updateData = {
      id: channelIdMessege,
      latestMessageTime: latestMessage.createdAt,
      latestSentMessageTime,
      latestMessageId: latestMessage._id,
      unreadMessageCount: updateCount
        ? oldUnreadMessageCount + 1
        : oldUnreadMessageCount,
    };

    messages.map((message) => {
      if (
        message.contentType === 'image' ||
        message.contentType === 'document'
      ) {
        // downloadMedia(this.msg, this.notification.shouldNotify);
        const media = [...message.data.items];
        const mediaIDs = message.data.items.map((item) => item.mediaID);
        message.data.items = mediaIDs;
        dispatch(mediaOperations.updateMediaItems(media));
      }
    });

    if (latestMessage.threadId) {
      dispatch(
        messagesOperations.updateMessages({
          channelID: channelIdMessege,
          messages: messagesObj,
          userId,
        }),
      );
    } else {
      dispatch(
        messagesOperations.addMessages({
          channelID: channelIdMessege,
          messages: messagesObj,
          userId,
        }),
      );
    }

    let record = {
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
      const thread = threadOperations.getThreadsById(updateData.id);
      if (latestMessage.messageType === 'CLMC') {
        const getThread = await dispatch(
          threadOperations.getThreadById({
            id: updateData.id,
            unreadMessageCount: 0,
            messageType: latestMessage.messageType,
            messageSubType: latestMessage.messageSubType,
            textMessage:
              latestMessage.contentType === 'text'
                ? latestMessage.text
                : latestMessage.contentType,
            latestMessageTime: `${latestMessage.createdAt} `,
          }),
        );
        dispatch(threadOperations.updateThread(record));
      } else if (thread) {
        let threadObj = {
          ...updateData,
          description: threadDescription ?? thread.description,
          textMessage:
            latestMessage.contentType === 'text'
              ? latestMessage.text
              : latestMessage.contentType,
          latestMessageTime: `${latestMessage.createdAt} `,
        };
        dispatch(threadOperations.updateThread(threadObj));
      } else {
        dispatch(
          threadOperations.getThreadById({
            id: updateData.id,
            unreadMessageCount: updateData.unreadMessageCount,
          }),
        );
      }
      unreadMessegeCountThread();
      getThreadSorted();
    } else {
      if (latestMessage.messageType === 'CLMC') {
        const getChannel = await dispatch(
          threadOperations.getThreadById({
            id: updateData.id,
            unreadMessageCount: 0,
          }),
        );
      }

      dispatch(channelsOperations.updateChannel(updateData));
      unreadMessegeCountChannel();
      let channel = channelsOperations.getChannelById(updateData.id);
      let updateDataChannel = {
        ...updateData,
        customerGroupId: channel.customerGroupId,
      };
      unreadMessegeObjectUpdateInTree(updateDataChannel);
    }
    // Analytics.track('otp_verified', {mobile: payload.mobile});
  } catch (err) {
    // dispatch(getChannelsFailed(err.toString()));
    bugsnagService.notify({ error: 'Error in add channel messages' });
    console.log(err);
  }
};

export const removeChannelMessages = (payload) => async (dispatch) => {
  console.log('in remove channel  message', payload);
  try {
    const { channelID, ids } = payload;

    const channel = channelsOperations.getChannelById(channelID);
    const thread = threadOperations.getThreadsById(channelID);
    const channelMessageIds = messagesOperations.getMessageIdsByChannelID(
      channelID,
    );
    const removeMessageIds = ids;

    const userId = userOperations.getUser().id;

    console.log('remove hello', 1);
    console.log('remove messages 1', channelMessageIds, removeMessageIds);
    let finalMessageIds = _difference(channelMessageIds, removeMessageIds);
    // sendMessages([message]);

    var updateChannelDataNoLength = {
      id: channelID,
    };

    if (finalMessageIds.length) {
      let modifiedLatestMessage = messagesOperations.getMessageById(
        finalMessageIds[0],
      );
      var updateChannelData = {
        id: channelID,
      };
      if (channel && finalMessageIds[0] !== channel.latestMessageId) {
        dispatch(channelsOperations.updateChannel(updateChannelData));
      } else if (thread && finalMessageIds[0] !== thread.latestMessageId) {
        dispatch(threadOperations.updateThread(updateChannelData));
      } else {
        if (thread && !channel) {
          dispatch(threadOperations.updateThread(updateChannelDataNoLength));
        } else {
          dispatch(channelsOperations.updateChannel(updateChannelDataNoLength));
        }
      }
    } else {
      if (thread && !channel) {
        dispatch(threadOperations.updateThread(updateChannelDataNoLength));
      } else {
        dispatch(channelsOperations.updateChannel(updateChannelDataNoLength));
      }
    }

    dispatch(
      messagesOperations.removeMessages({
        channelID,
        ids: removeMessageIds,
        userId,
      }),
    );

    // Analytics.track('otp_verified', {mobile: payload.mobile});
  } catch (err) {
    // dispatch(getGroupsFailed(err.toString()));
    bugsnagService.notify({ error: 'Error in removing channel messages' });
    console.log(err);
  }
};

export const deleteChannelMessagesFromUI = (payload) => async (dispatch) => {
  console.log('in remove channel  message from UI', payload);
  try {
    const { channelID, messagesMap, deleteForEveryone } = payload;
    let userId = userOperations.getUser().id;

    const deleteMsgType = 'DEL2';

    for (const [key, value] of Object.entries(messagesMap)) {
      console.log('delete in loop', key, value);
      let msg = { ...value };
      msg.storageStatus = deleteMsgType;
      msg.status = 'toBeSent';
      msg.channelType = msg.data.channelType;
      messagesMap[key] = msg;
    }

    if (deleteMsgType === 'DEL2') {
      dispatch(
        messagesOperations.updateMessages({
          channelID,
          messages: Object.values(messagesMap),
          userId,
        }),
      );
    }
  } catch (err) {
    bugsnagService.notify({ error: 'Error in deleting channel msg from ui' });
    // dispatch(getGroupsFailed(err.toString()));
    console.log(err);
  }
};

export const resetMessageCount = (payload) => async (dispatch) => {
  console.log('in reset message count', payload);
  try {
    const { channelID } = payload;

    const channelReset = channelsOperations.getChannelById(channelID);
    const threadReset = threadOperations.getThreadsById(channelID);

    // const channel = channelsOperations.getChannelById(channelID);

    const updateChannelData = {
      id: channelID,
      unreadMessageCount: 0,
    };

    if (channelReset) {
      dispatch(channelsOperations.updateChannel(updateChannelData));
    }
    if (threadReset) {
      dispatch(threadOperations.updateThread(updateChannelData));
    }

    // Analytics.track('otp_verified', {mobile: payload.mobile});
  } catch (err) {
    // dispatch(getGroupsFailed(err.toString()));
    bugsnagService.notify({ error: 'Error in resetting msg count' });
    console.log(err);
  }
};
