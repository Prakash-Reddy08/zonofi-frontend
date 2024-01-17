import { useState, useEffect } from 'react';
import { useAtom } from 'jotai';
import { usePubNub } from 'pubnub-react';
import uuid from 'react-native-uuid';
import { Media, MessagePayload } from '../types';
import {
  ThemeAtom,
  TypingIndicatorTimeoutAtom,
  UsersMetaAtom,
  ErrorFunctionAtom,
} from '../state-atoms';
import { UriFileInput } from 'pubnub';
import {
  dispatch,
  getCurrentChannelId,
  getUserData,
  updateMessageMedia,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  FileUploadOutput,
  MessageType,
  ResizeImages,
  UploadToS3,
} from '@zonofi/shared';
import { getMediaUrl } from '../helpers';
import moment from 'moment';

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
  onSend?: (value: MessagePayload | File | UriFileInput) => void;
  /** Option to provide an extra actions renderer to add custom action buttons to the input. */
  extraActionsRenderer?: () => JSX.Element;
  /** Callback to render custom file preview JSX Element */
  filePreviewRenderer?: (file: File | UriFileInput) => JSX.Element | null;
}

/**
 * Allows users to compose messages using text and emojis
 * and automatically publish them on PubNub channels upon sending.
 */
export const useMessageInputCore = (props: CommonMessageInputProps) => {
  const pubnub = usePubNub();
  const userDetails = useAppSelector(getUserData);
  const { draftMessage, senderInfo, onSend, onBeforeSend, typingIndicator } =
    props;

  const [text, setText] = useState(draftMessage || '');
  const [file, setFile] = useState<FileUploadOutput[]>([]);
  const [messageType, setMessageType] = useState<MessageType>(MessageType.TEXT);
  const [typingIndicatorSent, setTypingIndicatorSent] = useState(false);
  const [loader, setLoader] = useState(false);
  const [users] = useAtom(UsersMetaAtom);
  const [theme] = useAtom(ThemeAtom);
  const channel = useAppSelector(getCurrentChannelId);
  const [onErrorObj] = useAtom(ErrorFunctionAtom);
  const onError = onErrorObj.function;
  const [typingIndicatorTimeout] = useAtom(TypingIndicatorTimeoutAtom);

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
        cId: channel,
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

      if (file?.length) {
        try {
          const files = [];
          await Promise.all(
            file?.map(async (f) => {
              if (message?.type === MessageType.IMAGE) {
                const resizedPics: any = await ResizeImages([f]);
                f.uri = resizedPics[0].path;
              }
              const { file } = f;
              const fileInfo = {
                name: file.name,
                type: file.type,
              };
              const presignedUrl = await getMediaUrl(
                message?._id,
                channel,
                pubnub.getUUID(),
                {
                  name: file.name,
                  cntType: file.type,
                },
                'put'
              );
              const uploadFile = { type: f.file.type, uri: f.uri as string };
              await UploadToS3(presignedUrl, uploadFile);
              files.push(fileInfo);
            })
          );
          const localFiles: Media[] = file?.map((f) => ({
            name: f.name,
            cntType: f.file.type,
            path: f.uri as string,
          }));
          dispatch(updateMessageMedia({ msgId: messageId, files: localFiles }));
          message = { ...message, media: files };
        } catch (error) {
          onError(error);
        }
      }

      await pubnub.publish({ channel, message });

      if (typingIndicator) stopTypingIndicator();
      clearInput();
    } catch (e) {
      console.log('ERROR: ', e);

      onError(e);
    } finally {
      setLoader(false);
    }
  };

  const startTypingIndicator = async () => {
    if (typingIndicatorSent) return;
    try {
      setTypingIndicatorSent(true);
      const message = { message: { type: 'typing_on' }, channel };
      pubnub.signal(message);
    } catch (e) {
      onError(e);
    }
  };

  const stopTypingIndicator = async () => {
    if (!typingIndicatorSent) return;
    try {
      setTypingIndicatorSent(false);
      const message = { message: { type: 'typing_off' }, channel };
      pubnub.signal(message);
    } catch (e) {
      onError(e);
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
    onError,
    sendMessage,
    setText,
    text,
    theme,
    startTypingIndicator,
    stopTypingIndicator,
    messageType,
    setMessageType,
  };
};
