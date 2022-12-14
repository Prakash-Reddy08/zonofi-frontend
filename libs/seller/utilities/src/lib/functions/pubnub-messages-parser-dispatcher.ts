import {
  addMessages,
  channelsApi,
  ClaimMessage,
  dispatch,
  getChannelById,
  getWorkspaceId,
  Media,
  MediaItem,
  Message,
  MessageContentType,
  OrderMessage,
  removeMessages,
  store,
  unreadMessegeCountChannel,
  unreadMessegeObjectUpdateInTree,
  updateChannel,
  updateMediaItems,
  updateMessages,
} from '@zonofi/seller-rtk-store';
import { MessageType, ThreadTypesEnum } from '@zonofi/shared';
import {
  ChannelMessagesDeleteProps,
  ChannelMessagesUpdateOrAddProps,
  Entity,
} from '../types';
import { publishMediaItems } from './media-operations';
import { v4 as uuidv4 } from 'uuid';
import _ from 'lodash';

export interface ChannelEntity {
  id: string;
  latestSentMessageTime: number;
}

export const parsePubNubMessage = (
  messages: Entity[] | Message[],
  timeToken: string | number,
  userId: string,
  type?: MessageType
) => {
  const channelsData: any[] = [];
  let mediaIDs: MediaItem[] = [];
  const messagesData: Message[] = [];

  for (let i = 0; i < messages.length; i++) {
    let mediaData: Media[] = [];
    if (messages[i]._v === 'v1' || _.isUndefined(messages[i]._v)) {
      const message = messages[i] as Entity;
      if (
        message.contentType === MessageContentType.IMAGE ||
        message.contentType === MessageContentType.DOCUMENT
      ) {
        const newMedia = getMediaFromV1(message.data.items)?.filter(
          (x) => x.mime !== undefined && x._id !== undefined
        );
        if (newMedia) {
          mediaData = [...mediaData, ...newMedia];
          mediaIDs = message.data.items.map((item: any) => ({
            id: item.mediaID,
          }));
        }
      }

      const newMessage = getMessageFromV1(message);

      if (message.messageType === MessageContentType.ORDER) {
        newMessage.data = getOrderItemsFromV1(message?.data);
      }
      if (message.messageType === MessageContentType.CLAIMS) {
        newMessage.data = getClaimItemsFromV1(message?.data);
      }
      if (!_.isEmpty(mediaData)) {
        newMessage.media = mediaData;
      }

      messagesData.push(newMessage);

      channelsData.push({
        id: message.channelID,
        latestSentMessageTime:
          message.senderID === userId ? message.createdAt : null,
      });
    } else {
      const message = messages[i] as Message;

      if (message.media && !_.isEmpty(message?.media)) {
        mediaIDs = message.media.map((x) => ({ id: x._id }));
      }
      messagesData.push({
        ...message,
        type: !_.isUndefined(type)
          ? getMessageContentType(message, type)
          : message.type,
      });

      channelsData.push({
        id: message.cId,
        latestSentMessageTime: message.sId === userId ? message.cAt : null,
      });
    }
  }

  return {
    channels: channelsData,
    messages: { channelID: messagesData[0].cId, messages: messagesData },
    mediaItems: mediaIDs,
  };
};

const getMessageContentType = (message: Message, messageType: MessageType) => {
  if (message.media && !_.isEmpty(message.media)) {
    return message.media[0].mime.includes(MessageContentType.IMAGE)
      ? MessageContentType.IMAGE
      : MessageContentType.DOCUMENT;
  } else {
    switch (messageType) {
      case MessageType.TEXT_MESSAGE:
        return MessageContentType.TEXT;
      case MessageType.CHANNEL_MEMBER_CREATED:
        return MessageContentType.CLMC;
      default:
        return MessageContentType.TEXT;
    }
  }
};
const getMediaFromV1 = (mediaItem: any[]) => {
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
    } as Media;
  });
};

const getMessageFromV1 = (message: any) => {
  return {
    _id: message._id,
    chnType:
      message.data.channelType ||
      (message?.data?.items?.length > 0
        ? message?.data?.items[0]?.channelType ?? 'T'
        : null),
    status: message.status,
    cAt: message.createdAt,
    type:
      (message.contentType as MessageContentType) ||
      (message.messageType as MessageContentType),
    cId: message.channelID,
    text: message.text,
    sId: message.senderID,
    rFor: message.repliedFor,
    user: {
      fName: message.user.firstName,
      lName: message.user.lastName ?? '',
      mbl: message.user.mobile ?? '',
      wId: message.user.workspaceId ?? '',
      id: message.user.id,
      email: message.user.email ?? '',
    },
    system:
      message.messageType === MessageContentType.CLAIM ||
      message.messageType === MessageContentType.CLAIMS ||
      message.messageType === MessageContentType.CLMC ||
      message.messageType === MessageContentType.ORDER,
    _v: 2,
  } as Message;
};

const getOrderItemsFromV1 = (orderData: any) => {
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
  } as OrderMessage;
};
const getClaimItemsFromV1 = (claimData: any) => {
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
  } as ClaimMessage;
};

export const parseAndDispatchAddChannelMessages = (
  args: ChannelMessagesUpdateOrAddProps,
  receiverSide: boolean
) => {
  const { messages, updateCount, channelID, channelMsgType, userId } = args;
  const messagesObj = [{ ...messages[0] }];

  const latestMessage = messagesObj[0];
  const channelType = channelMsgType ?? latestMessage?.chnType;
  const threadUpdateId = latestMessage?.cId;

  const channelIdMessage = threadUpdateId ?? channelID;
  const data = getChannelById(channelID);
  // const data = channeltype == ThreadTypesEnum.Thread
  //     ? //@ts-ignore
  //       threadOperations.getThreadsById(channelID)
  //     : getChannelById(channelID);

  const latestSentMessageTime =
    latestMessage.sId === userId ? latestMessage.cAt : null;
  const oldUnreadMessageCount = data?.unreadMessageCount ?? 0;

  const updatedData: any = {
    id: channelIdMessage,
    latestMessageTime: latestMessage.cAt,
    latestSentMessageTime,
    latestMessageId: latestMessage._id,
    unreadMessageCount: updateCount
      ? oldUnreadMessageCount + 1
      : oldUnreadMessageCount,
  };

  messages.map((message) => {
    if (message.media && !_.isEmpty(message.media)) {
      const media = [...message.media];
      const mediaIDs = media.map((item) => ({ id: item._id }));
      dispatch(updateMediaItems(mediaIDs));
    }
  });

  if (latestMessage.thId) {
    dispatch(
      updateMessages({
        channelID: channelIdMessage,
        messages: messagesObj,
        userId,
      })
    );
  } else {
    dispatch(
      addMessages({
        channelID: channelIdMessage,
        messages: messagesObj,
        userId,
      })
    );
  }

  if (channelType === ThreadTypesEnum.Thread) {
    // const record = {
    //   id: channelIdMessege,
    //   latestSentMessageTime,
    //   latestMessageId: latestMessage._id,
    //   textMessage:
    //     latestMessage.contentType === 'text'
    //       ? latestMessage.text
    //       : latestMessage.contentType,
    //   latestMessageTime: `${latestMessage.createdAt} `,
    // };
    // const thread = threadOperations.getThreadsById(updateData.id);
    // if (latestMessage.messageType === 'CLMC') {
    //   const getThread = await dispatch(
    //     threadOperations.getThreadById({
    //       id: updateData.id,
    //       unreadMessageCount: 0,
    //       messageType: latestMessage.messageType,
    //       messageSubType: latestMessage.messageSubType,
    //       textMessage:
    //         latestMessage.contentType === 'text'
    //           ? latestMessage.text
    //           : latestMessage.contentType,
    //       latestMessageTime: `${latestMessage.createdAt} `,
    //     })
    //   );
    //   @ts-ignore
    //   dispatch(threadOperations.updateThread(record));
    // } else if (thread) {
    //   const threadObj = {
    //     ...updateData,
    //     //@ts-ignore
    //     description: threadDescription ?? thread.description,
    //     textMessage:
    //       latestMessage.contentType === 'text'
    //         ? latestMessage.text
    //         : latestMessage.contentType,
    //     latestMessageTime: `${latestMessage.createdAt} `,
    //   };
    //   dispatch(threadOperations.updateThread(threadObj));
    // } else {
    //   dispatch(
    //     threadOperations.getThreadById({
    //       id: updateData.id,
    //       unreadMessageCount: updateData.unreadMessageCount,
    //     })
    //   );
    // }
    // unreadMessegeCountThread();
    // getThreadSorted();
  } else {
    // if (latestMessage.messageType === 'CLMC') {
    //   const getChannel = await dispatch(
    //     threadOperations.getThreadById({
    //       id: updateData.id,
    //       unreadMessageCount: 0,
    //     })
    //   );
    // }

    unreadMessegeCountChannel();
    const channel = getChannelById(updatedData.id);
    if (channel) {
      const updateDataChannel = {
        ...updatedData,
        customerGroupId: channel.customerGroupId,
      };
      dispatch(updateChannel(updateDataChannel));
      unreadMessegeObjectUpdateInTree(updateDataChannel);
    }
  }
  sendMessages(messagesObj, receiverSide);

  return {
    updatedData,
    messagesObj,
    channelIdMessage,
    latestMessage,
    userId,
    channelType,
    messages,
  };
};

export const parseAndDispatchDeleteChannelMessages = async (
  payload: ChannelMessagesDeleteProps,
  userId: string,
  receiverSide: boolean
) => {
  const { channelID, messagesMap } = payload;
  for (const [key, value] of Object.entries(messagesMap)) {
    const msg = { ...(value as Message) };
    msg.sSts = 'DEL2';
    msg.status = 'toBeSent';
    messagesMap[key] = msg;
  }
  await dispatch(
    updateMessages({
      channelID,
      messages: Object.values(messagesMap),
      userId,
    })
  );
  sendMessages(Object.values(messagesMap), receiverSide);
};

const sendMessages = async (messages: Message[], receiverSide = false) => {
  for (const msg of messages) {
    if (msg.status === 'toBeSent') {
      const message = { ...msg };
      const { messageData, canPublish } = await publishMediaItems(
        message,
        receiverSide
      );
      if (canPublish) {
        if (msg?.chnType === 'C' || msg?.chnType === 'P') {
          if (msg?.chnType === 'C' && messageData.rFor) {
            const workspaceId = getWorkspaceId(store.getState());

            const replyMessageUID = uuidv4();
            const obj = {
              memberIds: [],
              senderId: msg?.sId,
              conversation: {
                message: {
                  type: 'ChatMessage',
                  //  entity: JSON.stringify(copy),
                  entity: { ...messageData, repliedFor: replyMessageUID },
                },
                // message: copy,
                repliedFor: {
                  type: 'ChatMessage',
                  //  entity: JSON.stringify(copy),
                  entity: messageData.rFor,
                },
              },
              workspaceId,
            };
          } else {
            const entityUpdated = _.cloneDeep(messageData);
            if (entityUpdated?.media && !_.isEmpty(entityUpdated?.media)) {
              entityUpdated.media.map((x) => {
                x.path = '';
              });
            }
            const requestObj = {
              channelId: msg?.cId,
              channelType: msg?.chnType,
              message: entityUpdated,
            };
            const response: any = await dispatch(
              channelsApi.endpoints.publishMessageToChannelHierarchy.initiate(
                requestObj
              )
            );
            if (response.data) {
              const { cId } = messageData;
              const ids = [messageData._id];

              if (['DEL1', 'DEL2'].includes(messageData?.sSts ?? '')) {
                dispatch(removeMessages({ cId, ids }));
              } else {
                const msgObj = {
                  status: 'sent',
                  sentTime: Number(response.data.timetoken / 10000),
                  _id: messageData._id,
                  storageStatus: 'U',
                };
                dispatch(
                  updateMessages({
                    cId,
                    messages: [msgObj],
                  })
                );
              }
            } else {
              console.log(response, 'api error');
            }
          }
        } else {
          // publishMessage(userId, copy);
        }
      }
    }
  }
};
