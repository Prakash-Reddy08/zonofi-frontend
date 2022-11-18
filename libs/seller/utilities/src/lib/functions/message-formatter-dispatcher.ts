import moment from 'moment';
import {
  addChannelMessages,
  dispatch,
  MessageModel,
  VerifyOTPResponse as User,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import { ImageFile, Media } from '../types';
import { convertIntTo2DigitStr } from './formatters';

export const parseAndDispatchMessage = (
  user: User,
  message: MessageModel,
  channelID: string,
  channelType: string,
  replyingFor: MessageModel | {},
  resetReplyingFor: () => void
) => {
  const userData = user;
  const userToContactData = {
    mobile: userData.mobile,
    firstName: userData.firstName,
    lastName: userData.lastName,
    company: userData.company,
    email: userData.email,
    id: userData.id,
    avatar: userData.avatar,
    name: userData.name,
    isTappitUser: true,
    inPhoneBook: true,
    systemFirstName: userData.firstName,
    systemLastName: '',
    lastAccessedTime: 0,
    city: userData.city,
    subtitle: userData.subtitle,
    workspaceId: userData.workspaceId,
  };
  const newMsgID = message._id || uuidv4();
  const createdAt = moment().valueOf();
  const newMessage: MessageModel = {
    _id: newMsgID,
    text: message.text || '',
    // location: message.location
    //   ? [message.location.latitude, message.location.longitude]
    //   : [],
    messageType: message.messageType || '',
    channelID,
    createdAt: Number(message.createdAt) || createdAt,
    senderID: user.id,
    contentType: message.contentType || 'text',
    status: 'toBeSent',
    additionalInfo: message.additionalInfo ? message.additionalInfo : [],
    user: userToContactData,
    memberIds:
      channelType === 'C' && !!replyingFor ? [replyingFor.user?.id] : [],
    system: message.system ? message.system : !!message.messageType,
    isChannel: true,
    repliedFor: replyingFor?._id || '',

    data: { ...message.data, channelType: channelType } || {},
  };
  dispatch(
    addChannelMessages({
      channelID: channelID,
      messages: [newMessage],
      updateCount: false,
    })
  );
  if (replyingFor) {
    resetReplyingFor();
  }
};

export const parseFilesToMediaArray = (
  selectedFiles: ImageFile[],
  channelID: string,
  channelType: string,
  selectedImages: ImageFile[],
  forWeb: boolean
) => {
  selectedFiles = selectedFiles.length > 0 ? selectedFiles : selectedImages;
  const media: Media[] = [];
  const messageID = uuidv4();
  selectedFiles.map((image, index) => {
    const lastIndex = image.path.lastIndexOf('.');
    const fileExt = image.path.substring(lastIndex + 1);
    let contentUrl: string;
    if (forWeb) {
      contentUrl = `${image.contentUrl.substring(0, lastIndex)}.${fileExt}`;
    } else {
      contentUrl = `${image.contentUrl}`;
    }
    if (image.mime.startsWith('image')) {
      const imageIndex = convertIntTo2DigitStr(index + 1);
      contentUrl = `${imageIndex}.${fileExt}`;
    }
    const contentType = image.mime === 'application/pdf' ? 'document' : 'image';
    media.push({
      mediaID: uuidv4(),
      contentUrl,
      localPath: `${image.path}`,
      storageStatus: 'P',
      mimeType: image.mime,
      contentType: contentType,
      isLoading: true,
      messageID,
      channelID: channelID,
      size: image.size,
      channelType: channelType,
    });
  });

  return { media, messageID };
};
