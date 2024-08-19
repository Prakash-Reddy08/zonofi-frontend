import React, { useEffect, useState } from 'react';
import { Tooltip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { usePubNub } from 'pubnub-react';
import _ from 'lodash';
import {
  dispatch,
  getAllChannelsAndThreads,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  useCreateIssueThreadMutation,
  useGetLoggedInUserType,
  MultiToastType,
  actionToastContent,
  useParseFileMutation,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  getBufferFromFile,
  LoadingSpinner,
  WarningModal,
} from '@zonofi/shared';
import {
  COMMS_SVGS,
  updateMessageForThread,
} from '@zonofi/communication-components';
import {
  MessageActionKeys,
  deleteMessage,
  isOwnMessage,
  useGetMessageActionsMap,
  usePublishMessage,
} from '@zonofi/pubnub-common';
import Clipboard from '@react-native-clipboard/clipboard';
import { Buffer } from 'buffer';
import axios from 'axios';
import { MessageEnvelope } from '@zonofi/common';

interface MessageActionsProps {
  envelope: MessageEnvelope;
  onForwardMessage: () => void;
  onEditMessage: () => void;
  onCreateThread: () => void;
  chatBubbleWidth: number;
  onReplyMessage: () => void;
}

export const MessageActions: React.FC<MessageActionsProps> = ({
  envelope,
  onForwardMessage,
  onEditMessage,
  onCreateThread,
  chatBubbleWidth,
  onReplyMessage,
}) => {
  const pubnub = usePubNub();
  const navigate = useNavigate();

  const loggedInUser = useGetLoggedInUserType();

  const { message, actions, channel, timetoken, uuid } = envelope;
  const { publishMessage } = usePublishMessage();

  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;

  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[
    channel || ''
  ];
  const [createIssue, response] = useCreateIssueThreadMutation();
  const [parseFile, parseResponse] = useParseFileMutation();
  const selectedPrincipalId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;
  const workspaceId = useAppSelector(getWorkspaceId);

  const { text, type, _id, sId, media = [], fileUrl = '' } = message;
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const isOwn = isOwnMessage(sId, currentChannel);

  const onDeleteMessage = () => {
    const onSuccess = () => {
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.SUCCESS,
      });
      setOpenWarningModal(false);
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
    };
    const onError = () => {
      const actionsContent = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'message',
        status: MultiToastType.ERROR,
      });
      setOpenWarningModal(false);
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
    };
    deleteMessage(pubnub, envelope, onSuccess, onError);
  };

  const createIssueThread = () => {
    if (loggedInUser === 'distributor')
      createIssue({
        sellerWorkspaceId: selectedPrincipalId || workspaceId,
        message: text || type,
        messageId: _id,
        channelId: channel,
      });
    else onCreateThread();
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      try {
        if (!_.isArray(response.data)) {
          const threadId = response.data.id;
          const updatedMessage = updateMessageForThread(envelope);
          publishMessage(threadId, updatedMessage, uuid);
          pubnub.addMessageAction({
            channel: channel,
            messageTimetoken: timetoken as string,
            action: { type: 'thread', value: threadId },
          });
        }
        navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
      } catch (e) {
        console.error(e);
      }
    }
  }, [response]);

  const onParseFile = async () => {
    try {
      let data;
      if (media[0]?.path) {
        const checkText = 'base64,';
        const index = media[0]?.path.indexOf(checkText);
        const mediaData = media[0]?.path.slice(index + checkText.length);
        const byteCharacters = Buffer.from(mediaData, 'base64').toString(
          'binary'
        );
        const byteArrays = [];
        const sliceSize = 1024;
        for (
          let offset = 0;
          offset < byteCharacters.length;
          offset += sliceSize
        ) {
          const slice = byteCharacters.slice(offset, offset + sliceSize);
          const byteNumbers = new Array(slice.length);
          for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
          }
          const byteArray = new Uint8Array(byteNumbers);
          byteArrays.push(byteArray);
        }
        data = new Blob(byteArrays, { type: media[0].cntType });
      } else {
        const fileSource = fileUrl || media[0]?.cUrl || '';
        const response = await axios.get(fileSource, {
          method: 'GET',
          responseType: 'blob',
        });
        data = response.data;
      }
      const formData = new FormData();
      formData.append('file', data);
      parseFile({
        sellerWorkspaceId: selectedPrincipalId || workspaceId,
        body: formData,
      });
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (parseResponse?.status && parseResponse.data) {
      const actionsContent = actionToastContent({
        actionPerformed: 'parsed',
        entity: 'file',
        status: MultiToastType.SUCCESS,
      });
      handleCopy(parseResponse.data);
      dispatch(updateActionToastData({ ...actionsContent, visibility: true }));
    }
  }, [parseResponse]);

  const messageActionIcons: Record<MessageActionKeys, JSX.Element> = {
    delete: (
      <COMMS_SVGS.DeleteIcon
        onClick={() => {
          setOpenWarningModal(true);
        }}
      />
    ),
    edit: <COMMS_SVGS.EditIcon onClick={onEditMessage} />,
    thread: <COMMS_SVGS.ReplyArrow onClick={createIssueThread} />,
    copy: (
      <COMMS_SVGS.CopyIcon
        onClick={() => handleCopy(editedText || text || '')}
      />
    ),
    reply: (
      <COMMS_SVGS.ForwardArrow
        style={{ transform: 'scale(-1, 1)' }}
        onClick={onReplyMessage}
      />
    ),
    forward: <COMMS_SVGS.ForwardArrow onClick={onForwardMessage} />,
    star: <div />,
    pin: <div />,
    parse: parseResponse?.isLoading ? (
      <LoadingSpinner size={'small'} />
    ) : (
      <COMMS_SVGS.CopyIcon onClick={onParseFile} />
    ),
  };

  const requiredActions = Object.values(
    useGetMessageActionsMap(messageActionIcons, envelope)
  );

  let chatActionPostionStyle = {};

  if (!isOwn) {
    chatActionPostionStyle = { left: `${50 + chatBubbleWidth - 48 - 70}px` };
  } else {
    chatActionPostionStyle = {
      right: '50px',
      transform: 'translateY(-30px)',
    };
  }

  return (
    requiredActions.length !== 0 && (
      <>
        <div
          className={`actions actions__${isOwn ? 'left' : 'right'}`}
          style={{
            position: 'absolute',
            ...chatActionPostionStyle,
          }}
        >
          {requiredActions.map(({ condition, icon, tooltip }, index) =>
            condition ? (
              <Tooltip key={index} title={tooltip}>
                {icon}
              </Tooltip>
            ) : null
          )}
        </div>
        <WarningModal
          open={openWarningModal}
          heading={'Warning'}
          content={'Do you want to delete this message?'}
          cancelButton={{
            text: 'Cancel',
            onPress: () => setOpenWarningModal(false),
          }}
          primaryButton={{ text: 'Yes', onPress: onDeleteMessage }}
          onClose={() => setOpenWarningModal(false)}
        />
      </>
    )
  );
};

const handleCopy = async (text: string) => {
  Clipboard.setString(text);
};
