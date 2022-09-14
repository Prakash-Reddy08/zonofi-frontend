// @ts-nocheck
import * as Utils from '../Utils';
import HistorySpecialMessageProcessor from './HistorySpecialMessageProcessor.ts';
import {
  isMessageTypeVersionSupported,
  isMessageTypeVersionHigher,
} from '../../Common/Utils/Chats/MessageVersion';
import { messagesOperations } from '../../State/Ducks/Messages';
import { channelsOperations } from '../../State/Ducks/Channels';
import { dispatch } from '../../App';
import { userOperations } from '../../State/Ducks/User';

export default class HistoryChatMessageProcessor {
  constructor(
    msg,
    userId,
    channels,
    contacts,
    messagesMap,
    isFirstTime,
    timetoken,
    latestMessageTime
  ) {
    this.msg = msg;
    this.isSpecialMessage = false;
    this.loggedInUserId = userId;
    this.channels = channels;
    this.channelMessagesMap = messagesMap;
    this.contacts = contacts;
    this.isFirstTime = isFirstTime;
    this.timetoken = timetoken;
    this.latestMessageTime = latestMessageTime; //Array
    console.log('test678', latestMessageTime);
  }

  changeMsgStatus = (status) => {
    this.msg.status = status;
  };

  handleSpecialMsgs = () => {
    if (this.msg.messageType) {
      const process = new HistorySpecialMessageProcessor(
        this.msg,
        this.channels,
        this.contacts,
        this.channelMessagesMap,
        this.isFirstTime
      );
      // console.log('process',process);
      process.execute();
    }
    const channelID = this.msg.channelID;
    if (this.channelMessagesMap[channelID]) {
      this.channelMessagesMap[channelID][this.msg._id] = this.msg;
    } else {
      const msgId = this.msg._id;
      const msg = this.msg;
      this.channelMessagesMap[channelID] = {};
      this.channelMessagesMap[channelID][msgId] = msg;
    }
    // this.orders[this.order.channelID] = this.order;
  };

  replaceContacts = () => {
    // this.msg.user = Utils.getContactObj(this.msg.user);
    // if (this.msg.recipients && this.msg.recipients instanceof Array) {
    //   const replacedRecipients = [...this.msg.recipients];
    //   _.forEach(replacedRecipients, (t) => {
    //     t.contact = Utils.getContactObj(t.contact);
    //   });
    //   this.msg.recipients = replacedRecipients;
    // }
  };

  replaceText = () => {
    if (this.msg.messageType === 'MODF') {
      // this.msg.text =
      //   this.msg.user._id === this.loggedInUserId
      //     ? 'You have proposed a new offer.'
      //     : `${
      //         this.msg.user.inPhoneBook ? this.msg.user.name : `~${this.msg.user.systemFirstName}`
      //       } has proposed a new offer.`;
    } else {
      // this.msg.text = Utils.replacementText(this.msg, this.contactsInMsg);
    }
  };

  replaceCreatedAt = () => {
    if (Date.parse(this.msg.createdAt)) {
      this.msg.createdAt = Date.parse(this.msg.createdAt);
    }
  };

  checkInDB = () => {
    console.log('in check in db', this.msg);
    this.msg.isInDB = false;
    let isInDB = false;
    let temp;
    if (!this.msg.isChannel) {
      return false;
    }
    console.log('in check in db1', this.msg);
    if (
      this.channelMessagesMap[this.msg.channelID] &&
      this.channelMessagesMap[this.msg.channelID][this.msg._id]
    ) {
      // console.log('MESSAGE yes in map', this.channelMessagesMap);
      temp = this.channelMessagesMap[this.msg.channelID][this.msg._id];
      this.msg.isInDB = true;
      isInDB = true;
      if (temp && this.msg.storageStatus === 'DEL2') {
        if (temp.storageStatus !== 'DEL2') {
          this.channelMessagesMap[this.msg.channelID][this.msg._id] = this.msg;
          return false;
        }
      }
    }
    if (!temp) {
      temp = messagesOperations.getMessageById(this.msg._id);
      console.log('no in db', temp);
      if (temp) {
        this.msg.isInDB = true;
        isInDB = true;
        if (temp && this.msg.storageStatus === 'DEL2') {
          if (temp.storageStatus !== 'DEL2') {
            return false;
          }
        }
      }
      // console.log('MESSAGE yes in db', temp);
    }
    if (temp) {
      this.msg.status = temp.status;
      this.msg.contentType = temp.contentType;
      this.msg.mimeType = temp.mimeType;
      // console.log('in db', isInDB);
      if (!isInDB) {
        return true;
      }
      return false;
    }
    return true;
  };

  addToDB = () => {
    // if (
    //   [
    //     'EXPR',
    //     'EXPI',
    //     'RJCT',
    //     'PAID',
    //     'PCON',
    //     'INVO',
    //     'GRPC',
    //     'GRPR',
    //     'GRPU',
    //     'ONBD',
    //     'MODF',
    //     '',
    //     'CLMC',
    //     'DWLD',
    //   ].includes(this.msg.messageType)
    // ) {
    if (['WSMC', 'WSIS', 'DWLD'].includes(this.msg.messageType)) {
      return true;
    }

    // add Message
    const channelID = this.msg.channelID;
    if (this.channelMessagesMap[channelID]) {
      console.log('normal', this.msg.messageType);
      this.channelMessagesMap[channelID][this.msg._id] = this.msg;
    } else {
      const msgId = this.msg._id;
      const msg = this.msg;
      // channelMessages
      this.channelMessagesMap[channelID] = {};
      this.channelMessagesMap[channelID][msgId] = msg;
      // channel
      if (this.channels[channelID]) {
        if (this.channels[channelID].latestMessageTime < this.msg.createdAt) {
          this.channels[channelID] = {
            ...this.channels[channelID],
            latestMessageTime: this.msg.createdAt,
            latestMessageId: this.msg._id,
          };
        }

        if (
          this.msg.senderID === this.loggedInUserId &&
          this.channels[channelID].latestSentMessageTime < this.msg.createdAt
        ) {
          this.channels[channelID] = {
            ...this.channels[channelID],
            latestSentMessageTime: this.msg.createdAt,
          };
        }
      } else {
        this.channels[channelID] = {
          id: channelID,
          latestSentMessageTime:
            this.msg.senderID === this.loggedInUserId
              ? this.msg.createdAt
              : null,
          // latestMessageTime: this.msg.createdAt,
          // latestMessageId: this.msg._id,
        };
      }
    }
    // last message time
    this.latestMessageTime[0] =
      this.timetoken > this.latestMessageTime[0]
        ? this.timetoken
        : this.latestMessageTime[0];

    console.log(
      'MESSAGE addToDB',
      this.channelMessagesMap,
      this.latestMessageTime
    );
    return true;
    // } else {
    //   console.log('other type', this.msg.messageType);
    //   const text =
    //     'Message type is not supported. Please update the app to latest version.';
    //   this.createUnsupportedChatMessage(this.msg, text, this.msg.user);
    //   return false;
    // }
  };

  createUnsupportedChatMessage = (msg, text, sender) => {
    console.log('oldMsg', msg);
    const newMsg = {
      _id: msg._id,
      text,
      transactionID: msg.transactionID,
      location: [],
      messageType: '',
      channelID: msg.channelID,
      createdAt: msg.createdAt,
      senderID: sender.id,
      contentType: 'text',
      contentUrl: '',
      dealStatus: 'N',
      storageStatus: 'P',
      status: 'RCVDACKD',
      isLoading: false,
      mimeType: 'text',
      localPath: '',
      additionalInfo: [],
      user: sender,
      system: false,
      recipients: msg.recipients || [],
      repliedFor: '',
    };
    console.log('newMsg', newMsg);

    this.msg = newMsg;

    if (this.channelMessagesMap[this.msg.channelID]) {
      this.channelMessagesMap[this.msg.channelID][this.msg._id] = this.msg;
    } else {
      const msgId = this.msg._id;
      const msg = this.msg;
      this.channelMessagesMap[this.msg.channelID] = {};
      this.channelMessagesMap[this.msg.channelID][msgId] = msg;
    }
    console.log('msgMap', this.channelMessagesMap);
  };

  execute = () => {
    console.log('in history chat message processor', this.msg);
    if (['DEL1', 'DEL2'].includes(this.msg.storageStatus)) {
      console.log('DELETE MESSAGE', this.msg);
      if (
        this.channelMessagesMap[this.msg.channelID] &&
        this.channelMessagesMap[this.msg.channelID][this.msg._id]
      ) {
        delete this.channelMessagesMap[this.msg.channelID][this.msg._id];
      } else {
        dispatch(
          messagesOperations.removeChannelMessages({
            channelID: this.msg.channelID,
            ids: [this.msg._id],
          })
        );
      }
    } else {
      this.replaceContacts();
      this.replaceText();
      this.replaceCreatedAt();
      if (this.isFirstTime) {
        this.changeMsgStatus('RCVDACKD');
      } else {
        this.changeMsgStatus('RCVD');
      }

      const notInDB = this.checkInDB();
      console.log('MESSAGE execute', notInDB);
      if (notInDB) {
        (this.msg.isGroup || this.msg.isChannel) && this.addToDB();
        console.log('6', this.channelMessagesMap);
        this.handleSpecialMsgs();
      }
    }
  };
}
