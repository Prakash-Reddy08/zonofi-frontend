/* eslint-disable arrow-parens */
import HistoryChatMessageProcessor from './HistoryChatMessageProcessor';

import { dispatch } from '../../App';
import { userOperations } from '../../State/Ducks/User';
import { channelsOperations } from '../../State/Ducks/Channels';
import { contactsOperations } from '../../State/Ducks/Contacts';
import { messagesOperations } from '../../State/Ducks/Messages';
import { mediaOperations } from '../../State/Ducks/Media';
import { threadOperations } from '../../State/Ducks/Threads';
export default class PubNubHistoryManager {
  constructor(messages, userId) {
    this.channelNames = [];
    this.userId = userId;
    this.channels = {};
    this.contacts = {};
    this.messagesMap = {};
    this.isFirstTime = true;
    this.messages = messages;
    this.latestMessageTime = [
      userOperations.getUser().lastMessageTimetoken ?? 0,
    ];
  }

  updateData = () => {
    console.log(
      'before insertion history',
      this.channels,
      this.contacts,
      this.messagesMap,
    );

    const channels = Object.values(this.channels);
    const contacts = Object.values(this.contacts);
    let messagesArr = Object.values(this.messagesMap);
    console.log('testwer', messagesArr);
    let finalMessages = [];
    let finalMedia = [];

    messagesArr.map((messages) => {
      console.log('testwerM', messages);

      let normalizedMessages = Object.values(messages).map((message) => {
        if (
          message.contentType === 'image' ||
          message.contentType === 'document'
        ) {
          finalMedia = [...finalMedia, ...message.data.items];
          const mediaIDs = message.data.items.map((item) => item.mediaID);
          message.data.items = mediaIDs;
        }
        return message;
      });
      finalMessages = [...finalMessages, ...normalizedMessages];
    });
    console.log(
      'before insertion history 1',
      channels,
      contacts,
      finalMessages,
      finalMedia,
      this.latestMessageTime,
    );

    const user = {
      id: this.userId,
      lastMessageTimetoken: Number(this.latestMessageTime[0]),
    };
    console.log('user dispatch', user);

    var channelTypeCheck = false;
    finalMessages.map((el) => {
      if (el.data.channelType === 'TH') {
        channelTypeCheck = true;
      }
    });
    let channelNameThread =
      channelTypeCheck && finalMessages[0]?.user?.firstName;

    dispatch(mediaOperations.updateMediaItems(finalMedia));
    const thread = threadOperations.getThreadsById(channels[0]?.id);
    if (channelTypeCheck && thread) {
      if (thread) {
        dispatch(threadOperations.updateThreads(channels));
      } else {
        let threadObj = {
          id: channels[0].id,
          channelName: channelNameThread,
          unreadMessageCount: 0,
          linkedWorkspaceId: null,
          accessType: 'PVT',
          profilePic: null,
          contentType: null,
          isDefault: false,
          customerGroupId: null,
          groupsId: null,
          appId: null,
          parentChannelId: null,
          channelType: 'TH',
          channelSubType: 'THT',
          membersCount: { count: 2 },
        };
        dispatch(threadOperations.updateThread(threadObj));
      }
    }

    if (!channelTypeCheck) {
      dispatch(channelsOperations.updateChannels(channels));
    }

    dispatch(contactsOperations.updateContacts(contacts));
    dispatch(
      messagesOperations.updateMessagesWithoutChannelID({
        messages: finalMessages,
      }),
    );
    dispatch(userOperations.updateLastMessageTimetoken(user));
  };

  processMessage = (msg, timetoken) => {
    console.log('test90', this.latestMessageTime);
    const process = new HistoryChatMessageProcessor(
      msg,
      this.userId,
      this.channels,
      this.contacts,
      this.messagesMap,
      this.isFirstTime,
      timetoken,
      this.latestMessageTime,
    );
    if (msg?._id && msg._id !== '') process.execute();
  };

  execute = async () => {
    for (let mIndex = 0; mIndex < this.messages.length; mIndex++) {
      let msg = this.messages[mIndex];
      this.processMessage(msg.entity, msg.timetoken);
    }
    this.updateData();
  };
}
