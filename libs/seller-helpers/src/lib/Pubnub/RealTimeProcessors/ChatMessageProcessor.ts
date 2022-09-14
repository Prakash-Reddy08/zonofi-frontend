// @ts-nocheck
import NavigationService from '../../Common/Utils/NavigationService';
import SpecialMessageProcessor from './SpecialMessageProcessor';
import { showNotification } from '../PubnubService';
import { dispatch } from '../../App';
import { messagesOperations } from '../../State/Ducks/Messages';
import { threadOperations } from '../../State/Ducks/Threads';
import { ThreadTypesEnum } from '../../Utils/enum-types';

export default class ChatMessageProcessor {
  constructor(msg, userId, notifyPath, notifyParams) {
    this.msg = msg;
    // this.contactsInMsg = Utils.extractContactsFromMsg(msg, 'ChatMessage');
    this.notification = {
      routeName: '',
      params: {},
      shouldNotify: true,
    };
    this.loggedInUserId = userId;
    this.notifyPath = notifyPath;
    this.notifyParams = notifyParams;
  }

  changeMsgStatus = (status) => {
    this.msg.status = status;
  };

  handleSpecialMsgs = () => {
    if (this.msg.messageType) {
      const process = new SpecialMessageProcessor(
        this.msg,
        this.loggedInUserId
      );
      process.execute();
    }
  };

  replaceContacts = () => {
    // this.msg.user = contactUtils.addContact(this.msg.user);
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
      //     : `${getContactName(this.msg.user)} has proposed a new offer.`;
    } else {
      // this.msg.text = Utils.replacementText(this.msg, this.contactsInMsg);
    }
  };

  replaceCreatedAt = () => {
    if (Date.parse(this.msg.createdAt)) {
      this.msg.createdAt = Date.parse(this.msg.createdAt);
    }
  };

  setNotificationVals = () => {
    console.log('test1', 1);
    const { name: routeName, params } = NavigationService.getCurrentRoute();
    this.notification.shouldNotify = false;
    console.log(
      'test2',
      routeName,
      params,
      this.msg.senderID,
      this.loggedInUserId
    );
    if (routeName) {
      this.notification.routeName = routeName;
      this.notification.params = params;
      this.notification.shouldNotify = true;
      // if (
      //   this.msg.senderID !== this.loggedInUserId ||
      //   ['CLMC', 'WSMU'].includes(this.msg.messageType)
      // ) {
      //   // if (!['channels', 'Channels'].includes(this.notification.routeName)) {
      //   //   this.notification.shouldNotify = true;
      //   // } else if (
      //   //   !this.notification.params ||
      //   //   this.notification.params.channelID !== this.msg.channelID
      //   // ) {
      //   //   console.log('test3', 3);
      //   //   this.notification.shouldNotify = true;
      //   // }
      //   this.notification.shouldNotify = true;
      //   // if (
      //   //   this.notification.routeName === "Offers" &&
      //   //   this.msg.messageType === "SDAC"
      //   // ) {
      //   //   this.notification.shouldNotify = false;
      //   // }
      // }
    }

    console.log('114', this.notification);
  };

  checkInDB = () => {
    console.log('in check in Db ', 1);
    const temp = messagesOperations.getMessageById(this.msg._id);
    console.log('in check in Db 1', temp);
    if (temp?.channelID === this.msg?.channelID) {
      console.log('message already in db!!!', 1);
      if (this.msg.storageStatus === 'DEL2') {
        return true;
      }
      this.msg.status = temp.status;
      this.msg.contentType = temp.contentType;
      this.msg.mimeType = temp.mimeType;

      return false;
    }
    return true;
  };

  processNotification = () => {
    console.log('msg Type', this.msg.messageType);
    if (
      this.loggedInUserId !== this.msg.user.id ||
      ['WSIS', 'WSMC'].includes(this.msg.messageType) ||
      (this.msg.messageType === 'CLMC' &&
        (!this.msg.data.isPrivate ||
          (this.msg.data.isPrivate && this.msg.data.isLinkedWorkspace) ||
          this.msg.messageSubType === 'CLMA'))
    ) {
      console.log('in process notify', this.notification.shouldNotify);
      if (this.notification.shouldNotify) {
        showNotification(this.msg, this.notifyPath, this.notifyParams);
      }
    }
  };

  handleUnsupportedMsgType = (msg, text) => {
    console.log('msg check', msg);
    // createChatMessage(data, msg.user, false, msg);
  };

  addToDB = () => {
    if (['WSMC', 'WSIS', 'DWLD'].includes(this.msg.messageType)) {
      return true;
    }
    // if (this.msg.contentType === 'image') {
    //   // downloadMedia(this.msg, this.notification.shouldNotify);
    //   const media = [...this.msg.data.items];
    //   const mediaIDs = this.msg.data.items.map((item) => item.mediaID);
    //   this.msg.data.items = mediaIDs;
    //   dispatch(mediaOperations.updateMediaItems(media));
    //   return false;
    // }
    // if (
    //   [
    //     'WSMU',
    //     'CLMC',
    //     'EXPR',
    //     'EXPI',
    //     'RJCT',
    //     'PAID',
    //     'PCON',
    //     // 'INVO',
    //     'ONBD',
    //     'CTLG',
    //     'MODF',
    //     'GRPU',
    //     '',
    //   ].includes(this.msg.messageType)
    // ) {
    //   //ChatMessages.create(this.msg);
    //   console.log('msg check', this.msg, this.notification.shouldNotify);
    //   if (this.msg.isGroup || this.msg.isChannel) {
    //     dispatch(
    //       messagesOperations.addChannelMessages({
    //         channelID: this.msg.channelID,
    //         // groupID: '5f561b3ed8851337d9719bdf',
    //         messages: [this.msg],
    //         updateCount: this.notification.shouldNotify,
    //       }),
    //     );
    //   }
    // } else {
    //   const text =
    //     'Message type is not supported. Please update app to the latest version.';
    //   this.handleUnsupportedMsgType(this.msg, text);
    // }
    if (this.msg.isGroup || this.msg.isChannel) {
      dispatch(
        messagesOperations.addChannelMessages({
          channelID: this.msg.channelID,
          // groupID: '5f561b3ed8851337d9719bdf',
          messages: [this.msg],
          updateCount: this.notification.shouldNotify,
          channelMsgType: this.msg.data.channelType,
        })
      );
    }
    return true;
  };

  execute = () => {
    console.log('entered execute chat message processor', this.msg);
    if (['DEL1', 'DEL2'].includes(this.msg.storageStatus)) {
      //realmDispatch(removeDeletedMessage(this.msg._id));

      dispatch(
        messagesOperations.removeChannelMessages({
          channelID: this.msg.channelID,
          ids: [this.msg._id],
        })
      );

      /// updating last deleted msgid & timetoken in thread
      if (
        this.msg.channelType === ThreadTypesEnum.Thread ||
        this.msg.data.channelType === ThreadTypesEnum.Thread
      ) {
        let thread = threadOperations.getThreadsById(this.msg.channelID);
        if (this.msg._id === thread.latestMessageId && thread) {
          let obj = {
            contentType: this.msg.contentType,
            id: this.msg.channelID,
            textMessage: 'Message deleted',
          };
          dispatch(threadOperations.updateThread(obj));
        }
      }
    } else {
      console.log('entered chat message processor 1', 1);
      const isMsgNotInDB = this.checkInDB();
      if (isMsgNotInDB) {
        this.replaceContacts();
        this.replaceText();
        this.replaceCreatedAt();
        this.setNotificationVals();
        this.changeMsgStatus('RCVD');
        const notMediaMsg = this.addToDB();
        console.log('check 90', notMediaMsg);
        this.handleSpecialMsgs();
        if (notMediaMsg) {
          this.processNotification();
        }
      }
    }
  };
}
