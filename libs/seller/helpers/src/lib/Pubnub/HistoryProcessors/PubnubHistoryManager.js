/* eslint-disable arrow-parens */
import HistoryChatMessageProcessor from './HistoryChatMessageProcessor';

// removed seller store

// import {
//   threadOperations,
//   mediaOperations,
//   messagesOperations,
//   channelsOperations,
//   contactsOperations,
//   userOperations,
//   dispatch,
// } from '@zonofi/seller-store';

export default class PubNubHistoryManager {
  constructor(messages, userId) {
    this.channelNames = [];
    this.userId = userId;
    this.channels = {};
    this.contacts = {};
    this.messagesMap = {};
    this.isFirstTime = true;
    this.messages = messages;
    // this.latestMessageTime = [
    //   userOperations.getUser().lastMessageTimetoken ?? 0,
    // ];
  }
  updateData = () => {
    console.log(
      'before insertion history',
      this.channels,
      this.contacts,
      this.messagesMap,
      this.messages,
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
          const mediaIDs = message?.data?.items?.map((item) => item.mediaID);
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
      this.latestMessageTime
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

    // dispatch(mediaOperations.updateMediaItems(finalMedia));
    // const thread = threadOperations.getThreadsById(channels[0]?.id);
    // if (channelTypeCheck && thread) {
    //   if (thread) {
    //     dispatch(threadOperations.updateThreads(channels));
    //   } else {
    //     let threadObj = {
    //       id: channels[0].id,
    //       channelName: channelNameThread,
    //       unreadMessageCount: 0,
    //       linkedWorkspaceId: null,
    //       accessType: 'PVT',
    //       profilePic: null,
    //       contentType: null,
    //       isDefault: false,
    //       customerGroupId: null,
    //       groupsId: null,
    //       appId: null,
    //       parentChannelId: null,
    //       channelType: 'TH',
    //       channelSubType: 'THT',
    //       membersCount: { count: 2 },
    //     };
    //     dispatch(threadOperations.updateThread(threadObj));
    //   }
    // }

    // if (!channelTypeCheck) {
    //   dispatch(channelsOperations.updateChannels(channels));
    // }

    // dispatch(contactsOperations.updateContacts(contacts));
    // dispatch(
    //   messagesOperations.updateMessagesWithoutChannelID({
    //     messages: finalMessages,
    //   })
    // );
    // dispatch(userOperations.updateLastMessageTimetoken(user));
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
      this.latestMessageTime
    );
    if (msg?._id && msg._id !== '') process.execute();
  };

  execute = async () => {
    console.log(this.channels, '###');

    for (let mIndex = 0; mIndex < this.messages.length; mIndex++) {
      let msg = this.messages[mIndex];
      const messageEntity = getMessageForV1(msg.entity);
      this.processMessage(messageEntity, msg.timetoken);
    }
    console.log(this.channels, '###');

    this.updateData();
  };
}

const getMessageForV1 = (msg) => {
  if (msg?._v === 2) {
    const messageEntity = {
      _id: msg._id,
      text: msg.text,
      location: [],
      messageType: msg.type || msg.sType,
      channelID: msg.channelID ?? msg.cId,
      createdAt: msg.cAt,
      senderID: msg.sId,
      contentType: msg.type,
      status: msg.status,
      additionalInfo: [],
      user: {
        mobile: msg.user.mbl,
        firstName: msg.user.fName,
        lastName: msg.user.lName,
        email: msg.user.email,
        id: msg.user.id,
      },
      system:
        msg.type === 'CLMC' ||
        msg.type === 'CLMA' ||
        msg.sType === 'CLMA' ||
        msg.sType === 'CLMS' ||
        msg.sType === 'ORDR' ||
        msg.type === 'ORDR' ||
        msg.type === 'CLM' ||
        msg.type === 'CLMS',
      isChannel: true,
      repliedFor: msg.rFor,
      data: {
        channelType: msg.chnType,
        items: undefined,
      },
      storageStatus: msg.sSts,
    };
    if (msg.sType === 'ORDR') {
      messageEntity.data = getOrderItemsFromV1(msg?.data);
    }
    if (msg.sType === 'CLMS' || msg.sType === 'CLM') {
      messageEntity.data = getClaimItemsFromV1(msg?.data);
    }
    const mediaItems = [];
    if (msg.media && msg.media?.length > 0 ) {
      msg.media.map((x) => {
        mediaItems.push({
          channelID: msg.cId,
          channelType: msg.chnType,
          contentType: x.cType,
          contentUrl: x.cUrl,
          isLoading: false,
          localPath: x.path,
          mediaID: x._id,
          messageID: msg._id,
          mimeType: x.mime,
          storageStatus: x.sSts,
        });
      });
      messageEntity.data = {...messageEntity.data, items: mediaItems };
      messageEntity.data = {...messageEntity.data, channelType: msg.chnType};
      messageEntity.data = {...messageEntity.data, channelId:  msg.cId};
    }
    return messageEntity;
  }
  return msg;
};

const getOrderItemsFromV1 = (orderData) => {
  return {
    orderId: orderData?.orderId,
    totalWithTax: orderData?.totalWithTax,
    refOrderNumber: orderData?.refOrderNumber,
    suggestedOrderNumber: orderData?.suggestedOrderNumber,
    principalWorkspaceId: orderData?.principalWorkspaceId,
    profilePic: orderData?.profilePic,
    generationType: orderData?.generationType,
    eventStatus: orderData?.eventStatus,
    eventTimestamp: orderData?.eventTimestamp,
    itemCount: orderData?.itemCount,
    erpOrderNumber: orderData?.erpOrderNumber,
    orderDate: orderData?.orderDate,
    billingRefNumber: orderData?.billingRefNumber,
    status: orderData?.status,
  };
};
const getClaimItemsFromV1 = (claimData) => {
  return {
    channelId: claimData?.channelId,
    channelName: claimData?.channelName,
    channelType: claimData?.channelType,
    claimActivityCount: claimData?.claimActivityCount,
    claimCode: claimData?.claimCode,
    claimId: claimData?.claimId,
    claimLockTime: claimData?.claimLockTime,
    claimMonth: claimData?.claimMonth,
    claimSubmissionDate: claimData?.claimSubmissionDate,
    claimYear: claimData?.claimYear,
    claimedActivityCount: claimData?.claimedActivityCount,
    claimedAmount: claimData?.claimedAmount,
    eventStatus: claimData?.eventStatus,
    inviteId: claimData?.inviteId,
    invoiceRefNumber: claimData?.invoiceRefNumber,
    nonClaimedActivityCount: claimData?.nonClaimedActivityCount,
    principalWorkspaceId: claimData?.principalWorkspaceId,
    profilePic: claimData?.profilePic,
    status: claimData?.status,
    taxAmount: claimData?.taxAmount,
    totalAmount: claimData?.totalAmount,
  };
};
