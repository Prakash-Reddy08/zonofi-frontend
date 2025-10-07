import {
  ChannelTypeEnum,
  dispatch,
  getChannelById,
  getChannelMessages,
  getSelectedMessage,
  getUserData,
  store,
  updateSelectedMessage,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { isUndefined } from 'lodash';
import { useCallback, useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import moment from 'moment';
import {
  UploadToS3,
  Media,
  MessagePayload,
  MessageType,
  FileUploadOutput,
  timeDiffIs24Hrs,
} from '@zonofi/common';
import { getMediaType } from '../functions';
import { useGetPresignedUrl, usePublishMessage } from '../hooks';
import { MessageInputModes } from './interface';

interface MessageInputCoreProps {
  channelId: string;
}

export const useMessageInputCore = ({ channelId }: MessageInputCoreProps) => {
  const loggedInUser = useGetLoggedInUserType();
  const { publishMessage } = usePublishMessage();
  const { getPresignedUrl } = useGetPresignedUrl();

  const user = getUserData(store.getState());
  const userId = user?.id;
  const channel = getChannelById(channelId)(store.getState());
  const { latestWaMessageTimeToken, channelType, status } = channel || {};
  const channelMessagesSelector = getChannelMessages(channelId);
  const channelMessages = channelMessagesSelector(store.getState());
  const { action: msgAction, envelope: actionEnvelope } =
    useAppSelector(getSelectedMessage) || {};

  const [text, setText] = useState('');
  const [loader, setLoader] = useState(false);
  const [file, setFile] = useState<FileUploadOutput[]>([]);
  const [messageType, setMessageType] = useState<MessageType>(MessageType.TEXT);
  const [messageMode, setMessageMode] = useState<MessageInputModes>('customer');

  const handleInputChange = (newText: string) => {
    setText(newText);
  };

  const handleFileChange = (file: FileUploadOutput[]) => {
    try {
      setMessageType(MessageType.MEDIA);
      setFile(file);
    } catch (e) {
      console.error(e);
    }
  };

  const handleModeSelector = (mode: MessageInputModes) => {
    setMessageMode(mode);
  };

  const handleRemoveFile = (index: number) => {
    const updatedFiles = [...file];
    updatedFiles.splice(index, 1);
    setFile(updatedFiles);
  };

  const disabled = useMemo(() => {
    if (loggedInUser === 'distributor') return false;
    const receivedMessages = channelMessages?.filter(
      (x) => x.message?.sId !== userId
    );
    const channelHasMessage =
      (status ? channelMessages : receivedMessages)?.length === 0;
    if (channelType === ChannelTypeEnum.CUSTOMERTHREAD && channelHasMessage) {
      if (!isUndefined(latestWaMessageTimeToken)) {
        return timeDiffIs24Hrs(latestWaMessageTimeToken as string);
      } else return true;
    }
    return false;
  }, [channelMessages, channelType, latestWaMessageTimeToken, status]);

  const isValidInputText = useCallback(() => {
    return !!text.trim().length || !!file?.length;
  }, [file, text]);

  const inputDisabled = useMemo(
    () => loader || disabled || !isValidInputText(),
    [disabled, isValidInputText, loader]
  );

  const clearInput = () => {
    setFile([]);
    setText('');
  };

  const sendMessage = async () => {
    if (loader) return;
    try {
      if (!isValidInputText()) return;
      const messageId = uuidv4() as string;
      let message = {
        _id: messageId,
        text,
        type: messageType,
        sId: userId,
        cId: channelId,
        cAt: moment().valueOf(),
        user: {
          firstName: user?.firstName,
          lastName: user?.lastName,
          mobile: user?.mobile,
          email: user?.email,
          id: userId,
        },
        chnType: channelType,
        _v: 2,
      } as MessagePayload;
      setLoader(true);

      if (msgAction === 'reply' && !isUndefined(actionEnvelope)) {
        message.rFor = actionEnvelope.message._id;
      }

      const files: Media[] = [];
      const localFiles: Media[] = [];
      if (file?.length) {
        try {
          await Promise.all(
            file?.map(async (f) => {
              const { file } = f;
              const fileId = uuidv4() as string;
              const fileInfo: Media = {
                _id: fileId,
                name: file.name,
                cntType: file.type,
                type: getMediaType(file.type),
              };
              const presignedUrl = await getPresignedUrl({
                name: file.name,
                cntType: file.type,
                type: getMediaType(file.type),
                method: 'put',
                channelId,
                messageId,
              });
              const uploadFile = { type: file.type, uri: f.uri as string };
              await UploadToS3(presignedUrl, uploadFile);

              files.push(fileInfo);
              localFiles.push({ ...fileInfo, path: f.uri as string });
            })
          );
          message = { ...message, media: files };
        } catch (error) {
          console.error(error);
        }
      }
      publishMessage({
        channelId,
        message,
        isInternalNote: messageMode === 'internal',
      });
      clearInput();
    } catch (e) {
      console.error('ERROR: ', e);
    } finally {
      setLoader(false);
      dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
    }
    setText('');
    setMessageType(MessageType.TEXT);
  };

  return {
    disabled,
    handleInputChange,
    sendMessage,
    text,
    inputDisabled,
    loader,
    file,
    isValidInputText,
    handleFileChange,
    handleRemoveFile,
    messageMode,
    handleModeSelector,
  };
};
