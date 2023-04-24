import PubNub from 'pubnub';
import { AppState } from 'react-native';
import {
  localStorage,
  NotificationTitle,
  NotificationMessages,
  ChatMessageProcessor,
  envConfig,
  createUUID,
  isMessageTypeVersionHigher,
  isMessageTypeVersionSupported,
  localNotificationService,
  mediaService,
  ThreadTypesEnum,
  NavigationService,
  isWeb,
} from '../../lib';

// removed seller store

// import { dispatch } from '@zonofi/seller-store';
import moment from 'moment';
// import {
//   NotificationTitle,
//   NotificationMessages,
// } from './Notifications/NotificationMessages';
// import ChatMessageProcessor from './RealTimeProcessors/ChatMessageProcessor';
// import { envConfig } from '../envConfig';
// import { Api } from '@zonofi/seller-store';
// import { createUUID } from '../createUUID';
// import firebase from 'react-native-firebase';
// import BugsnagNotify from '../Common/Utils/BugsnagNotify';
// import {Analytics} from '../Config/bugSnagConfig';
// import {
//   isMessageTypeVersionHigher,
//   isMessageTypeVersionSupported,
// } from '../Chats/MessageVersion';
import { v4 as uuidv4 } from 'uuid';

// import createChatMessage from '../Features/cloudChatMessageCreation';
// import { isWeb } from '../config';
// import { localNotificationService } from '../Notifications/LocalNotificationService';
// import {
//   channelsOperations,
//   userOperations,
//   pubnubOperations,
//   threadOperations,
//   mediaOperations,
// } from '@zonofi/seller-store';

// import { mediaService } from '../Media/MediaService';
// import { ThreadTypesEnum } from '../enum-types';
// import NavigationService from '../NavigationService';
import _ from 'lodash';

const pnConfig = {
  publishKey: envConfig.getConfigValue('PUBNUB_PUBLISH_KEY'),
  subscribeKey: envConfig.getConfigValue('PUBNUB_SUBSCRIBE_KEY'),
  secretKey: envConfig.getConfigValue('PUBNUB_SECRET_KEY'),
  uuid: 'hhhh',
};
let appState = '';
let inboundChannel;
export const pubnub = new PubNub(pnConfig);
let watchOutboxFlag = false;

function publishMessage(userId, copy) {
  console.log('msg in publish', copy);
  const channelNames = [];
  channelNames.push(copy.channelID);

  const messageV2 = getMessageFromV1(copy);

  const message = {
    type: 'ChatMessage',
    //  entity: JSON.stringify(copy),
    entity: messageV2,
  };

  let path = '';
  let params = {};
  let userMobile = '';
  let systemFirstName = '';
  let messageType = '';
  let imgUrl = '';

  path = '/Chat';
  params = {
    channelId: copy.channelID,
  };

  // const offerChatFromPrivateChat = 'zono://Offers/Chat/:channelID',
  // const contactThread = 'zono://Chats/ContactThread/:contactThreadID'

  console.log('CHANNEL NAMES', channelNames);

  // channelNames.push('inbound_zonosystem_v3');
  const channelLen = channelNames.length;
  let countPublishes = 0;
  for (let index = 0; index < channelLen; index++) {
    const channelName = channelNames[index];
    console.log('PATH IN SENDOR', path);

    // const pngcm = {
    //   data: {
    //     path,
    //     params,
    //     userId,
    //     userMobile,
    //     systemFirstName,
    //     messageType,
    //     imgUrl,
    //     body: NotificationMessages(copy, 'fcm'),
    //     title: NotificationTitle(copy, 'fcm'),
    //     object: {
    //       one: '1',
    //       two: '2',
    //     },
    //   },
    //   android: {
    //     priority: 'high',
    //     importance: 'high',
    //   },
    // };
    const pnGcm = {
      data: {
        notification: {
          body: NotificationMessages(copy, 'fcm'),
          title: NotificationTitle(copy, 'fcm'),
        },
        eventDate: copy.createdAt,
        eventId: uuidv4(),
        messageType: '',

        addInfo: {
          channelId: copy.channelID,
          type: copy.type,
          text: copy.text,
          senderId: copy.senderID,
        },
      },
      android: {
        priority: 'high',
        importance: 'high',
      },
    };
    console.log('PATH----------------', path, params);
    console.log('inbound channel', inboundChannel);
    console.log('chanel name', channelName);
    if (channelName !== inboundChannel) {
      message.pn_gcm = pnGcm;
    } else {
      delete message.pnGcm;
    }

    console.log('PUB NUG GCM', message);

    pubnub.publish(
      {
        message,
        channel: channelName,
        sendByPost: false, // true to send via post
        storeInHistory: true, // override default storage options
      },
      (status, response) => {
        if (status.error) {
          // handle error
        } else {
          countPublishes += 1;
          if (channelLen === countPublishes) {
            console.log('message Published w/ timetoken', copy);
            const { channelID } = copy;
            const ids = [copy._id];
            console.log('678', channelID, ids);
            // dispatch(messagesOperations.removeQueueMessage(copy._id));
            if (['DEL1', 'DEL2'].includes(copy.storageStatus)) {
              // dispatch(messagesOperations.removeMessages({channelID, ids}));
            } else {
              // realmDispatch(
              //   updateMessage({
              //     status: 'sent',
              //     sentTime: Number(response.timetoken / 10000),
              //     _id: copy._id,
              //     storageStatus: 'U',
              //   }),
              // );
              let msg = {
                status: 'sent',
                sentTime: Number(response.timetoken / 10000),
                _id: copy._id,
                storageStatus: 'U',
              };
              // dispatch(
              //   messagesOperations.updateMessages({
              //     channelID,
              //     messages: [msg],
              //   }),
              // );
            }
          }

          trackPublishMsg(message, channelName);
        }
      }
    );
  }
  // }
}

const getMediaFromV1 = (mediaItem) => {
  return mediaItem.map((x) => {
    return {
      _id: x.mediaID,
      cUrl: x.contentUrl, // file Name
      path: x.localPath, // local path
      sSts: x.storageStatus, // store status
      mime: x.mimeType,
      cntType: x.contentType, //content Type
      isL: true, // Is Loading
      size: x.size,
      name: x.contentUrl,
      cId: x.channelID,
    };
  });
};

const getMessageFromV1 = (message) => {
  const messageV2 = {
    _id: message._id,
    chnType:
      message.data.channelType ||
      (message?.data?.items?.length > 0
        ? message?.data?.items[0]?.channelType ?? 'T'
        : null),
    status: message.status,
    cAt: message.createdAt,
    type: message.contentType || message.messageType,
    cId: message.channelID,
    text: message.text,
    sId: message.senderID,
    rFor: message.repliedFor,
    sSts: message.storageStatus,
    user: {
      fName: message?.user?.firstName,
      lName: message.user.lastName ?? '',
      mbl: message.user.mobile ?? '',
      email: message.user.email ?? '',
      id: message.user.id ?? '',
    },
    system:
      message.messageType === 'CLAIM' ||
      message.messageType === 'CLAIMS' ||
      message.messageType === 'CLMC' ||
      message.messageType === 'ORDER',
    _v: 2,
  };

  if (message.messageType === 'ORDER') {
    messageV2.data = getOrderItemsFromV1(message?.data);
  }
  if (message.messageType === 'CLAIMS') {
    messageV2.data = getClaimItemsFromV1(message?.data);
  }
  if (message.contentType === 'image' || message.contentType === 'document') {
    const mediaData = getMediaFromV1(message.data.items)?.filter(
      (x) => x.mime !== undefined && x._id !== undefined
    );
    if (!_.isEmpty(mediaData)) {
      messageV2.media = mediaData;
    }
  }
  return messageV2;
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

function trackPublishMsg(message, channelName) {
  if (
    !['inbound_zonosystem_v3', `inbound_${message.entity.user.id}_v3`].includes(
      channelName
    )
  ) {
    let recipients = [];
    if (message.entity.isChannel) {
      (message?.entity?.recipients || []).map((t) => {
        if (t.contact.id !== message.entity.user.id) {
          recipients.push(t.contact.mobile);
        }
      });
    } else {
      const recipientID = channelName.split('_')[1];
      message?.entity?.recipients?.map((t) => {
        if (t.contact.id === recipientID) {
          recipients.push(t.contact.mobile);
        }
      });
    }

    let publishTime = moment().format();
    publishTime = publishTime.substring(0, publishTime.length - 6);
    // console.log('Analytics check', {
    //   messageID: message.entity._id,
    //   channelID: message.entity.channelID,
    //   sender_mobile: message.entity.user.mobile,
    //   recipients_mobile: recipients,
    //   publish_time: publishTime,
    //   recipient_count: message.entity.recipients.length - 1,
    //   message_type: message.entity.messageType,
    //   // is_group_message: message.entity.isCommunity,
    // });

    //   Analytics.track('message_publish', {
    //     messageID: message.entity._id,
    //     channelID: message.entity.channelID,
    //     sender_mobile: message.entity.user.mobile,
    //     recipients_mobile: recipients,
    //     publish_time: publishTime,
    //     recipient_count: message.entity.recipients.length - 1,
    //     message_type: message.entity.messageType,
    //     is_group_message: message.entity.isCommunity,
    //     is_offer: !!message.entity.dealID,
    //   });
  }
}

export async function sendMessages(msgs) {
  console.log('send messages entered 097787', msgs);
  // const userId = userOperations.getUser().id;
  // console.log('pubnub send messages entered', msgs, userId);
  // for (const msg of msgs) {
  //   const copy = { ...msg };
  //   if (copy?.data?.items?.length) {
  //     copy.data = { items: [...copy.data.items] };
  //   }
  //   // if (!['DEL1', 'DEL2'].includes(copy.storageStatus)) {
  //   //  console.log('............sending messages', copy);
  //   let canPublish = true;

  //   const memberIds = copy.memberIds;
  //   delete copy.memberIds;

  //   if (!['DEL1', 'DEL2'].includes(copy.storageStatus)) {
  //     if (copy.contentType === 'image' || copy.contentType === 'document') {
  //       // for sending messages again which are not sent
  //       console.log('sending message images', copy);
  //       if (copy.messageSubtype === 'FRWD') {
  //         let media = [];
  //         for (const mediaID of copy.data.items) {
  //           console.log('sending message image 1', mediaID);
  //           const mediaItem = mediaOperations.getMediaItemById(mediaID);
  //           console.log('sending message image 2', mediaItem);
  //           let mediaItemCopy = { ...mediaItem };
  //           mediaItemCopy.localPath = '';
  //           mediaItemCopy.isLoading = false;
  //           media.push(mediaItemCopy);
  //         }
  //         copy.data.items = media;
  //       } else {
  //         let media = [];
  //         let mediaData = copy.data.items;
  //         for (const mediaID of copy.data.items) {
  //           console.log('sending message image 1', mediaID);
  //           const mediaItem = mediaOperations.getMediaItemById(mediaID);
  //           console.log('sending message image 2', mediaItem);

  //           if (
  //             mediaItem.storageStatus === 'F' ||
  //             mediaItem.storageStatus === 'UF'
  //           ) {
  //             // dispatch(
  //             //   mediaOperations.updateMediaItem({
  //             //     mediaID: mediaItem.mediaID,
  //             //     isLoading: true,
  //             //     storageStatus: 'P',
  //             //   })
  //             // );
  //           }

  //           const isUploaded = isWeb()
  //             ? await mediaService.uploadMediaWeb(mediaItem)
  //             : await mediaService.uploadMedia(mediaItem);
  //           console.log('is Uploaded', isUploaded);
  //           if (isUploaded) {
  //             // dispatch(
  //             //   mediaOperations.updateMediaItem({
  //             //     mediaID: mediaItem.mediaID,
  //             //     isLoading: false,
  //             //     storageStatus: 'U',
  //             //   })
  //             // );
  //             // for receiver
  //             let mediaItemCopy = { ...mediaItem };
  //             mediaItemCopy.localPath = '';
  //             mediaItemCopy.isLoading = false;
  //             mediaItemCopy.storageStatus = 'P';
  //             media.push(mediaItemCopy);
  //           } else {
  //             canPublish = false;
  //             console.log('image upload failed', mediaItem.localPath);
  //             // dispatch(
  //             //   mediaOperations.updateMediaItem({
  //             //     mediaID: mediaItem.mediaID,
  //             //     isLoading: false,
  //             //     storageStatus: 'UF',
  //             //   })
  //             // );
  //           }
  //         }
  //         copy.data.items = media;
  //       }
  //     }
  //   }

  //   if (canPublish) {
  //     if (msg?.data?.channelType === 'C' || msg?.data?.channelType === 'P') {
  //       let obj = {
  //         channelId: msg?.channelID,
  //         channelType: msg?.data?.channelType,
  //         message: getMessageFromV1(copy),
  //       };
  //       if (msg?.data?.channelType === 'C' && copy.repliedFor) {
  //         const replyMessageUID = createUUID();

  //         const repliedFor =
  //             'messagesOperations.getMessageById(copy.repliedFor)',
  //           repliedForCopy = {
  //             _id: replyMessageUID,
  //             text: repliedFor.text || '',
  //             // text: 'test',
  //             location: repliedFor?.location?.latitude
  //               ? [repliedFor.location.latitude, repliedFor.location.longitude]
  //               : [],
  //             messageType: repliedFor.messageType || '',
  //             channelID: repliedFor.channelID,
  //             createdAt: repliedFor.createdAt,
  //             senderID: repliedFor.senderID,
  //             contentType: repliedFor.contentType,
  //             status: 'toBeSent',
  //             additionalInfo: repliedFor?.additionalInfo ?? [],
  //             user: repliedFor.user,
  //             system: repliedFor?.system ?? false,
  //             isChannel: true,
  //             repliedFor: '',
  //             data: repliedFor?.data ?? {},
  //             oldMsgId: repliedFor._id,
  //           };
  //         const workspaceId = userOperations.getUser().workspaceId;

  //         let obj = {
  //           memberIds: memberIds,
  //           senderId: msg?.senderID,
  //           conversation: {
  //             message: {
  //               type: 'ChatMessage',
  //               //  entity: JSON.stringify(copy),
  //               entity: { ...copy, repliedFor: replyMessageUID },
  //             },
  //             // message: copy,
  //             repliedFor: {
  //               type: 'ChatMessage',
  //               //  entity: JSON.stringify(copy),
  //               entity: repliedForCopy,
  //             },
  //           },
  //           workspaceId,
  //         };
          // const response = await Api.post(
          //   `channels/publishToThread/${workspaceId}`,
          //   obj
          // );

          // console.log('publish to thread', response?.data);
          // if (response.status === 200) {
          //   await dispatch(
          //     threadOperations.updateThreadRecords([response.data])
          //   );
          //   const { channelID } = copy;
          //   const ids = [copy._id];
          //   dispatch(
          //     messagesOperations.updateMessages({
          //       channelID,
          //       messages: [{...repliedFor, threadId: response?.data?.id}],
          //     }),
          //   );

          //   dispatch(messagesOperations.removeQueueMessage(copy._id));
          //   dispatch(messagesOperations.removeMessages({channelID, ids}));

          //   console.log(
          //     'thread path',
          //     `/admin/threads/chat?threadChannelID=${response?.data?.id}`
          //   );
          //   NavigationService.navigateToPath(
          //     `/admin/threads/chat?threadChannelID=${response?.data?.id}`
          //   );
          // }
        // } else {
          // const response = await Api.post('channels/publishToHierarchy', obj);
          // console.log(
          //   'customer group channels publishing to pubnub',
          //   response?.data
          // );
          // if (response) {
          //   const { channelID } = copy;
          //   const ids = [copy._id];
          //   console.log('678', channelID, ids);
          //   // dispatch(messagesOperations.removeQueueMessage(copy._id));
          //   if (['DEL1', 'DEL2'].includes(copy.storageStatus)) {
          //     // dispatch(messagesOperations.removeMessages({channelID, ids}));
          //   } else {
          //     let msgoBJ = {
          //       status: 'sent',
          //       sentTime: Number(response.timetoken / 10000),
          //       _id: copy._id,
          //       storageStatus: 'U',
          //     };
          //     dispatch(
          //       messagesOperations.updateMessages({
          //         channelID,
          //         messages: [msgoBJ],
          //       }),
          //     );
          //   }
          // }
    //     }
    //   } else {
    //     publishMessage(userId, copy);
    //   }
    // }
    // }
    // else {
    //   let modifiedCopy;
    //   if (copy.storageStatus === 'DEL2') {
    //     modifiedCopy = {
    //       ...copy,
    //       text: `⊘ ${copy.user.firstName} deleted this message`,
    //     };
    //   }
    //   publishMessage(userId, modifiedCopy);
    // }
  // }
}

function processACKD(msg, userId) {
  if (msg.senderID !== userId) {
    const msgInDB = false;
    // messagesOperations.getMessageById(msg._id);

    if (msgInDB) {
      let update = false;
      let deliveredAt, readAt;
      if (msgInDB.recipients) {
        msgInDB.recipients.map((t) => {
          if (t.contact.id === msg.senderID) {
            t.status = msg.status;
            if (msg.status === 'D') {
              deliveredAt = msg.createdAt;
            } else if (msg.status === 'R') {
              readAt = msg.createdAt;
            }
            update = true;
          }
        });
      } else {
        msgInDB.recipients = [];
      }
      // dispatch(
      //   messagesOperations.updateMessages({
      //     _id: msgInDB._id,
      //     recipients: msgInDB.recipients,
      //   }),
      // );
    }
  }
}

function trackReceiveMsg(msg, user) {
  if (
    msg.user.mobile !== user.mobile &&
    !['ACKD', 'GRPC', 'GRPR', 'ONBD'].includes(msg.messageType)
  ) {
    let receiveTime = moment().format();
    receiveTime = receiveTime.substring(0, receiveTime.length - 6);
    // console.log('Analytics check_receive', {
    //   messageID: msg._id,
    //   channelID: msg.channelID,
    //   sender_mobile: msg.user.mobile,
    //   recipient_mobile: userOperations.getUser().mobile,
    //   receive_time: receiveTime,
    //   message_type: msg.messageType,
    //   is_group_message: msg.isCommunity,
    //   is_offer: !!msg.dealID,
    // });
  }
}

function publishACKD(msgs, userId) {
  for (const tempMsg of msgs) {
    const msg = tempMsg;
    if (msg.user) {
      // const userInDB = userOperations.getUser();
      // const ackMessage = {
      //   _id: createUUID(),
      //   text: 'Acknowledgement',
      //   senderID: userId,
      //   channelID: msg.channelID,
      //   messageType: 'ACKD',
      //   createdAt: new Date().getTime(),
      //   status: 'D',
      //   user: { id: userId, mobile: userInDB.mobile },
      //   additionalInfo: [{ name: 'originalMessageID', value: msg._id }],
      // };

      // pubnub.publish(
      //   {
      //     message: {
      //       type: 'ChatMessage',
      //       entity: JSON.stringify(ackMessage),
      //     },
      //     channel: `inbound_${msg.user.id}_v3`,
      //     sendByPost: false, // true to send via post
      //     storeInHistory: true, // override default storage options
      //   },
      //   (status, response) => {
      //     if (status.error) {
      //       // handle error
      //     } else {
      //       //  console.log('ACK message Published w/ timetoken');
      //       // messagesOperations.updateMessages({
      //       //   _id: msg._id,
      //       //   status: 'RCVDACKD',
      //       // });
      //     }
      //   }
      // );
    }
  }
}

export function msgFromPubnub(messageObj, timetoken, userId, isHistory) {
  console.log('MESSAGE FROM PUBNUB', messageObj, timetoken);

  if (messageObj.type === 'ChatMessage') {
    let msg;
    if (
      typeof messageObj.entity === 'string' ||
      messageObj.entity instanceof String
    ) {
      msg = JSON.parse(messageObj.entity);
    } else {
      msg = messageObj.entity;
    }
    console.log('step 1', msg);

    if (!msg._id) {
      let errorMsg = '';
      if (!msg._id) {
        errorMsg = 'Message id missing';
      }
      return;
    }

    if (msg.messageType === 'ACKD') {
      processACKD(msg, userId);
      return;
    }

    if (!isMessageTypeVersionSupported(msg.messageType, msg._v)) {
      let text;
      console.log('isMessageTypeVersionSupported after', msg);
      if (isMessageTypeVersionHigher(msg.messageType, msg._v)) {
        text =
          'The message needs an updated version of the app. Please upgrade your app';
      } else {
        text =
          'The message has been sent from an incompatible version of the app';
      }

      // this.handleUnsupportedMsgType(msg, text, msg.user);
      return;
    }
    console.log('isMessageTypeVersionHigher after', msg);
    let processMsg = true;

    if (msg.messageType === 'GRPU') {
      console.log('GRPU message', msg);
    }

    if (processMsg) {
      console.log('processMsg', processMsg, messageObj);

      // dispatch(
      //   userOperations.updateLastMessageTimetoken({
      //     token: timetoken,
      //     updatePubnub: true,
      //   })
      // );
      let notifyPath = messageObj?.pn_gcm?.data?.path ?? '/Channels';
      let notifyParams = messageObj?.pn_gcm?.data?.params ?? {};

      const messageEntity = getMessageForV1(msg, messageObj);
      const process = new ChatMessageProcessor(
        { ...messageEntity },
        userId,
        notifyPath,
        notifyParams
      );
      process.execute();
    }
  }
}

const getMessageForV1 = (msg, messageObj) => {
  if (msg?._v === 2) {
    const messageEntity = {
      _id: msg._id,
      text: msg.text,
      location: [],
      messageType:
        msg.type || messageObj?.pn_gcm?.data?.messageType || msg.sType,
      channelID: msg.cId,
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
      system: false,
      isChannel: true,
      repliedFor: msg.rFor,
      data: {
        channelType: msg.chnType,
      },
      storageStatus: msg.sSts,
    };
    if (msg.sType === 'DWLD') {
      (messageEntity.data.queryParams = {
        workspaceId: msg?.data?.workspaceId || '',
      }),
        (messageEntity.data.fileName = msg?.data?.fileName),
        (messageEntity.data.downloadContentType =
          msg?.data?.downloadContentType || ''),
        (messageEntity.data.id = msg?.data?.id || '');
      messageEntity.data.status = 'S';
    }
    const mediaItems = [];
    if (msg.media && msg.media?.length > 0) {
      msg.media.map((x) => {
        mediaItems.push({
          channelID: x.cId,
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
      messageEntity.data.items = mediaItems;
      messageEntity.data.channelType = msg.chnType;
      messageEntity.data.channelID = msg.cId;
    }
    messageEntity.data.workspaceId = messageObj?.pn_gcm?.data?.workspace?.id;
    return messageEntity;
  }
  return msg;
};

export function showNotification(msg, notifyPath, notifyParams) {
  console.log('Triggering local notification', msg, notifyPath, notifyParams);

  let info = {
    path: notifyPath,
    params: notifyParams,
    mobile: msg.user.mobile,
    systemFirstName: msg.user.name,
    userId: msg.user.id,
  };

  const options = {
    soundName: 'default',
    playSound: true,
  };

  console.log('DEAL PATH', info);
  const RandomNumber = Math.floor(Math.random() * 10000) + 1;
  console.log('RANDOM NUMBER', RandomNumber, AppState.currentState);
  if (!isWeb()) {
    if (AppState.currentState === 'active') {
      localNotificationService.showNotification(
        RandomNumber.toString(),
        NotificationTitle(msg, 'fcm'),
        NotificationMessages(msg, 'fcm'),
        info,
        options
      );
    }
  }
}

export async function addChannelsForPushNotifications(channelsList) {
  const fcmToken = await localStorage.getItem('fcmToken');
  console.log('ADD CHANNELS TO PUSH', channelsList);
  console.log('FCM TOKEN', fcmToken);
  try {
    pubnub.push.addChannels({
      channels: channelsList,
      device: fcmToken,
      pushGateway: 'gcm', // apns, gcm, mpns
    });
  } catch (e) {
    //  console.log(e);
  }
}

export async function removeChannelsForPushNotifications(fcmToken) {
  // let channels = channelsOperations.getAllChannelIds();
  // const channelsList = [inboundChannel, ...channels];
  // console.log('REMOVE CHANNELS FROM PUSH', channelsList);
  // console.log('FCM TOKEN', fcmToken);
  // try {
  //   pubnub.push.removeChannels({
  //     channels: channelsList,
  //     device: fcmToken,
  //     pushGateway: 'gcm', // apns, gcm, mpns
  //   });
  // } catch (e) {
  //   //  console.log(e);
  // }
}

class PubnubService {
  start(userId) {
    console.log('pubnub', pubnub, userId);
    return new Promise((resolve) => {
      console.log('pubnub ready', pubnub.ready);
      if (pubnub.ready) {
        pubnub.reconnect();
        this.watchOutbox(userId);
        resolve(true);
        return;
      }

      console.log('initPubNub');
      pubnub.setUUID(userId);
      //  console.log('MY UUID', pubnub.getUUID());
      inboundChannel = `${userId}_inbound_v1`;
      // inboundChannel = '5f561b3ed8851337d9719bdf';

      const channelGroup = `${userId}_CGD`;

      pubnub.subscribe({
        channels: [
          inboundChannel,
          // 'inbound_5d482212f9eb29c875715c94_v3',
          // '5f374a9e227a4a9e2d1ba5f2_5ee21868392079942741c237',
          // '5f561b3ed8851337d9719bdf',
        ],
        channelGroups: [channelGroup],
        withPresence: true,
      });

      pubnub.addListener({
        status: (status) => {
          //  console.log('got status', status.category);
          // TODO:
          if (status.category === 'PNReconnectedCategory') {
            console.log('connected', 1);
            this.watchOutbox(userId);
          }
          if (status.category === 'PNNetworkIssuesCategory') {
            console.log('network issues', 1);
            //  this.removeOutboxWatch ();
          }
        },
        message: async (message) => {
          console.log('received message', message);

          msgFromPubnub(message.message, message.timetoken, userId);
        },
      });

      this.watchOutbox(userId);
      // pubnubOperations.updateHistoryUnreadMessageCounts();
    });
  }

  fcmRegister = (fcmToken) => {
    // let channels = channelsOperations.getAllChannelIds();
    // console.log('fcm register', fcmToken, channels);

    // try {
    //   pubnub.push.addChannels({
    //     channels: [inboundChannel, ...channels],
    //     // eslint-disable-next-line no-undef
    //     device: fcmToken,
    //     pushGateway: 'gcm', // apns, gcm, mpns
    //   });
    // } catch (e) {
    //   //  console.log(e);
    // }
  };

  updateLastMessageTimetoken = ({ token }) => {
    // console.log('in set mem', token);
    // const userId = userOperations.getUser().id;
    // pubnub.objects.setMemberships({
    //   uuid: userId,
    //   channels: [
    //     {
    //       id: `${userId}_inbound_v1`,
    //       custom: { lastMessageTimetoken: token },
    //     },
    //   ],
    //   include: {
    //     // To include channel fields in response
    //     channelFields: true,
    //     customFields: true,
    //     customChannelFields: true,
    //   },
    // });
  };

  /// new for pubunb

  updateLastUnreadMessegeTimetoken = async (payload) => {
    const { channelsId, time } = payload;
    try {
      const result = await pubnub.objects.setMemberships({
        channels: [
          {
            id: channelsId,
            custom: { lastReadTimetoken: time },
          },
        ],
        include: {
          // To include channel fields in response
          channelFields: true,
        },
      });
      console.log(result);
    } catch {
      console.log('operation failed w/ error:');
    }
  };

  getAllChannelMembershipsInfo = async (payload) => {
    // var userInfo = userOperations?.getUser()?.id;
    // try {
    //   if (payload) {
    //     const { page } = payload;
    //     const result = await pubnub.objects.getMemberships({
    //       uuid: userInfo,
    //       limit: 100,
    //       include: {
    //         totalCount: true,
    //         channelFields: true,
    //         customFields: true,
    //         customChannelFields: true,
    //       },
    //       page: {
    //         next: page,
    //       },
    //     });
    //     console.log(result);
    //     return result;
    //   } else {
    //     const result = await pubnub.objects.getMemberships({
    //       uuid: userInfo,
    //       limit: 100,
    //       include: {
    //         totalCount: true,
    //         channelFields: true,
    //         customFields: true,
    //         customChannelFields: true,
    //       },
    //     });
    //     console.log(result);
    //     return result;
    //   }
    // } catch (status) {
    //   console.log('operation failed w/ error:', status);
    // }
  };

  getAllChannelMembershipsInfoUnreadCountPubnub = async (payload) => {
    const { channelsArray, channelTimetokensArray } = payload;
    try {
      const result = await pubnub.messageCounts({
        channels: channelsArray,
        channelTimetokens: channelTimetokensArray,
      });

      return result;
    } catch (status) {
      console.log(status);
    }
  };

  ////
  ////lastMessageGet START

  getAllThreadLastMessage = async (channelsArray) => {
    const startTimer = Date.now() + 2;
    try {
      const result = await pubnub.fetchMessages(
        {
          channels: channelsArray,
          end: startTimer,
          count: 1,
        },

        async function (status, response) {
          if (response?.channels) {
            let result = response?.channels;
            for (let key in result) {
              let recentMsg = result[key][0];
              let msgCheck =
                recentMsg.message.entity.contentType === 'text' ||
                recentMsg.message.entity.messageType === 'CLMC' ||
                recentMsg.message.entity.channelType === ThreadTypesEnum.Thread;
              if (
                msgCheck &&
                recentMsg.message.entity.data.channelType ===
                  ThreadTypesEnum.Thread &&
                recentMsg.message.entity.messageSubtype !== 'FRWD' &&
                _.isUndefined(recentMsg.message.entity.messageSubtype)
              ) {
                let token = await recentMsg?.message?.entity?.createdAt;
                let threadObj = {
                  id: recentMsg.channel,
                  textMessage: recentMsg.message.entity.storageStatus
                    ? 'Message deleted'
                    : recentMsg.message.entity.text,
                  latestMessageTime: token,
                };
                // dispatch(threadOperations.updateThread(threadObj));
              } else if (
                recentMsg?.message?.entity?.data?.items &&
                recentMsg.message.entity.messageSubtype !== 'FRWD' &&
                _.isUndefined(recentMsg.message.entity.messageSubtype)
              ) {
                let validateType = recentMsg?.message?.entity?.data?.items[0];
                if (validateType?.channelType === ThreadTypesEnum.Thread) {
                  let token = await recentMsg?.message?.entity?.createdAt;
                  let threadObj = {
                    id: recentMsg.channel,
                    textMessage: recentMsg.message.entity.storageStatus
                      ? 'Message deleted'
                      : recentMsg.message.entity.contentType,
                    latestMessageTime: token,
                  };
                  // dispatch(threadOperations.updateThread(threadObj));
                }
              }
            }
          }
        }
      );
      return result;
    } catch (status) {
      console.log(status);
    }
  };

  ///end...

  // getLastMessageTimetoken = () => {
  //   return new Promise((resolve, reject) => {
  //     pubnub.objects.getMemberships(
  //       {
  //         uuid: userOperations.getUser().id,
  //         include: {
  //           channelFields: true,
  //           customFields: true,
  //           customChannelFields: true,
  //         },
  //       },
  //       (error, response) => {
  //         console.log('channels in GMT', error, response);
  //         const defaultToken = new Date().getTime() - 3600 * 24 * 7 * 1000;
  //         if (response) {
  //           const { data, status } = response;
  //           if (status === 200) {
  //             console.log('channels in GMT 1', data);
  //             const lastMessageTimetoken =
  //               (data && data[0]?.custom?.lastMessageTimetoken) || defaultToken;
  //             resolve(lastMessageTimetoken);
  //             // dispatch(
  //             //   userOperations.updateLastMessageTimetoken({
  //             //     token: lastMessageTimetoken,
  //             //   })
  //             // );
  //           } else {
  //             resolve(defaultToken);
  //           }
  //         }
  //       }
  //     );
  //   });
  // };

  wakeupWatchOutbox = (userId) => {
    if (!watchOutboxFlag) this.watchOutbox(userId);
  };
  watchOutbox = (userId) => {
    console.log('watchOutbox', 1);
    watchOutboxFlag = true;
    // let queueMessages = messagesOperations.getAllQueueMessages();
    // console.log('q msgs in watchoutbox', queueMessages);
    // processMessagesToPubnub(queueMessages);
  };

  removeOutboxWatch = () => {
    //  console.log('removeOutboxWatch');
    watchOutboxFlag = false;
  };
  _handleAppStateChange = (nextAppState) => {
    if (appState.match(/inactive|background/) && nextAppState === 'active') {
      appState = 'foreground';
    }
    console.log('APP STATE', appState);
  };
  stop() {
    //  console.log('stop');
    this.pubnub.disconnect();
    this.removeOutboxWatch();
  }
}

export const processMessagesToPubnub = (messages) => {
  console.log('in process Messages To pubnub', messages);
  let toBeSentMessages = [];
  let toBeSentACKDMessages = [];
  // let userId = userOperations.getUser().id;
  messages.forEach((message) => {
    const { status, senderID } = message;

    if (status && status === 'toBeSent') {
      toBeSentMessages.push(message);
    }

    // if (status && status === 'RCVD' && senderID != userId) {
    //   // RCVDMessages.push(message);
    // }
  });

  // sendMessages(toBeSentMessages, userId);
  // publishACKD(toBeSentACKDMessages, userId);
};

export const pubnubService = new PubnubService();
