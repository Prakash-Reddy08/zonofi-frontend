import { useState, useEffect, useMemo } from 'react';
import { usePubNub } from 'pubnub-react';
import uuid from 'react-native-uuid';
import {
  dispatch,
  getCurrentChannel,
  getCurrentChannelId,
  getTypingIndicatorTimeout,
  getUserData,
  useAppSelector,
  Media,
  MessagePayload,
  upsertMessage,
  getCurrentThreadId,
  upsertThread,
} from '@zonofi/seller-rtk-store';
import {
  FileUploadOutput,
  MessageType,
  ResizeImages,
  UploadToS3,
} from '@zonofi/shared';
import moment from 'moment';
import { getPresignedUrl } from '@zonofi/comms-helpers';

export interface CommonMessageInputProps {
  /** Option to set a placeholder message to display in the text window. */
  placeholder?: string;
  /** Option to set a draft message to display in the text window. */
  draftMessage?: string;
  /** Option to attach sender data directly to each message. Enable it for high-throughput environments.
   * This is an alternative to providing a full list of users directly into the Chat provider. */
  senderInfo?: boolean;
  /** Option to enable/disable firing the typing events when a user is typing a message. */
  typingIndicator?: boolean;
  /** Option to enable/disable the internal file upload capability. */
  fileUpload?: 'image' | 'all';
  /** Option to disable the input from composing and sending messages. */
  disabled?: boolean;
  /** Custom UI component to override default display for the Send button. */
  sendButton?: JSX.Element | string;
  /** Option to move action buttons (eg. file upload icon) to the right of the text input. */
  actionsAfterInput?: boolean;
  /** Callback to modify message content before sending it. This only works for text messages, not files. */
  onBeforeSend?: (value: MessagePayload) => MessagePayload;
  /** Callback for extra actions after sending a message. */
  onSend?: (value: MessagePayload) => void;
  /** Option to provide an extra actions renderer to add custom action buttons to the input. */
  extraActionsRenderer?: () => JSX.Element;
  /** Callback to render custom file preview JSX Element */
  filePreviewRenderer?: (file: File) => JSX.Element | null;
  isThread?: boolean;
}

/**
 * Allows users to compose messages using text and emojis
 * and automatically publish them on PubNub channels upon sending.
 */
export const useMessageInputCore = (props: CommonMessageInputProps) => {
  const pubnub = usePubNub();
  const userDetails = useAppSelector(getUserData);
  const { draftMessage, typingIndicator, isThread } = props;

  const [text, setText] = useState(draftMessage || '');
  const [file, setFile] = useState<FileUploadOutput[]>([]);
  const [messageType, setMessageType] = useState<MessageType>(MessageType.TEXT);
  const [typingIndicatorSent, setTypingIndicatorSent] = useState(false);
  const [loader, setLoader] = useState(false);
  const channel = useAppSelector(getCurrentChannelId);
  const thread = useAppSelector(getCurrentThreadId);
  const currentChannel = useMemo(()=>isThread ? thread : channel,[channel, isThread, thread]);
  const selectedChannel = useAppSelector(getCurrentChannel);
  const typingIndicatorTimeout = useAppSelector(getTypingIndicatorTimeout);

  /*
  /* Helper functions
  */
  const isValidInputText = () => {
    return !!text.trim().length || !!file?.length;
  };

  /*
  /* Commands
  */

  const sendMessage = async () => {
    if (loader) return;
    try {
      if (!file && !isValidInputText()) return;
      const messageId = uuid.v4() as string;
      let message = {
        _id: messageId,
        text,
        type: messageType,
        sId: userDetails.id,
        cId: currentChannel,
        cAt: moment().valueOf(),
        user: {
          name: userDetails?.firstName,
          lName: userDetails?.lastName,
          fName: userDetails?.firstName,
          mbl: userDetails?.mobile,
          email: userDetails?.email,
          id: userDetails?.id,
        },
        chnType: 'M',
        _v: 2,
      } as MessagePayload;
      setLoader(true);

      const files: Media[] = [];
      const localFiles: Media[] = [];
      if (file?.length) {
        try {
          await Promise.all(
            file?.map(async (f) => {
              const { file } = f;
              if (file.type.startsWith('image')) {
                const resizedPics: any = await ResizeImages([f]);
                f.uri = resizedPics[0].path;
              }
              const fileId = uuid.v4() as string;
              const fileInfo = {
                name: file.name,
                cntType: file.type,
              };

              const presignedUrl = await getPresignedUrl(
                message?._id,
                currentChannel,
                pubnub.getUUID(),
                fileInfo,
                'put'
              );
              const uploadFile = { type: f.file.type, uri: f.uri as string };
              await UploadToS3(presignedUrl, uploadFile);
              files.push({ ...fileInfo, _id: fileId });
              localFiles.push({
                name: f.name,
                cntType: f.file.type,
                path: f.uri as string,
                _id: fileId,
              });
            })
          );
          message = { ...message, media: files };
        } catch (error) {
          console.error(error);
        }
      }
      dispatch(
        upsertMessage({
          currentChannel,
          message: { ...message, media: localFiles },
          timetoken: Date.now() + '0000',
          publisher: userDetails.id,
        })
      );
      await pubnub.publish({ channel: currentChannel, message });

      await updateLatestMessageInChannelMetaData(
        currentChannel,
        text || messageType
      );

      if (typingIndicator) stopTypingIndicator();
      clearInput();
    } catch (e) {
      console.error('ERROR: ', e);
    } finally {
      setLoader(false);
    }
  };

  const updateLatestMessageInChannelMetaData = async (
    channelId: string,
    message: string
  ) => {
    try {
      const response = await pubnub.objects.getChannelMetadata({
        channel: channelId,
      });

      const currentMetadata = response.data;

      currentMetadata.custom = currentMetadata.custom || {};
      currentMetadata.custom['latestMessage'] = message;
      currentMetadata.custom['latestMessageTimeToken'] = Date.now() + '0000';

      await pubnub.objects.setChannelMetadata({
        channel: channelId,
        data: currentMetadata,
      });

      if (isThread) {
        dispatch(
          upsertThread({
            [channelId]: {
              latestMessage: message,
              latestMessageTimeToken: Date.now() + '0000',
            },
          })
        );
      }
    } catch (error) {
      pubnub.objects.setChannelMetadata({
        channel: selectedChannel?.id,
        data: {
          name: selectedChannel?.channelName,
          description: selectedChannel.description,
          custom: {
            latestMessage: message,
            latestMessageTimeToken: Date.now() + '0000',
          },
        },
      });
    }
  };

  const startTypingIndicator = async () => {
    if (typingIndicatorSent) return;
    try {
      setTypingIndicatorSent(true);
      const message = { message: { type: 'typing_on' }, channel };
      pubnub.signal(message);
    } catch (e) {
      console.error(e);
    }
  };

  const stopTypingIndicator = async () => {
    if (!typingIndicatorSent) return;
    try {
      setTypingIndicatorSent(false);
      const message = { message: { type: 'typing_off' }, channel };
      pubnub.signal(message);
    } catch (e) {
      console.error(e);
    }
  };

  const clearInput = () => {
    setFile(null);
    setText('');
  };

  /*
  /* Lifecycle
  */
  useEffect(() => {
    let timer = null;

    if (typingIndicatorSent) {
      timer = setTimeout(() => {
        setTypingIndicatorSent(false);
      }, (typingIndicatorTimeout - 1) * 1000);
    }

    return () => clearTimeout(timer);
  }, [typingIndicatorSent, typingIndicatorTimeout]);

  return {
    clearInput,
    file,
    setFile,
    isValidInputText,
    loader,
    sendMessage,
    setText,
    text,
    startTypingIndicator,
    stopTypingIndicator,
    messageType,
    setMessageType,
  };
};
