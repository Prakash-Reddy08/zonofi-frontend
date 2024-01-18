import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  AppId,
  ChannelType,
  MessageType,
  downloadFile,
  openFileInNewTab,
} from '@zonofi/shared';
import React, { useState } from 'react';
import './display-message.scss';
import {
  Media,
  MessageEnvelope,
  MessagePayload,
  getAllChannels,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  NewProductMessage,
  OrderMessageCard,
} from '@zonofi/comms-channels-stack';
import { TextInput } from '../text-input';
import { usePubNub } from 'pubnub-react';

interface DisplayMessageProps {
  messageType: MessageType;
  isEdit: boolean;
  envelope: MessageEnvelope;
  onCloseEdit?: () => void;
  channel: string;
  scrollToBottom?: () => void;
  scrolledBottom?: boolean;
}

export const DisplayMessage: React.FC<DisplayMessageProps> = ({
  messageType,
  isEdit,
  envelope,
  onCloseEdit,
  channel,
  scrollToBottom,
  scrolledBottom,
}) => {
  const pubnub = usePubNub();
  const actions = envelope.actions;
  const currentChannel = useAppSelector(getAllChannels)?.[channel];
  const appId = currentChannel?.appId as AppId;
  const channelType = currentChannel?.type as ChannelType;
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const message = envelope.message as MessagePayload;
  const [text, setText] = useState(editedText || message?.text);

  const DownloadButton = ({ url, name, type }) => {
    return (
      <div
        className={`pn-msg__downloadIcon ${
          messageType === MessageType.IMAGE || type?.startsWith('image')
            ? 'pn-msg__downloadIcon__image'
            : 'pn-msg__downloadIcon__document'
        }`}
        onClick={(e) => {
          e.stopPropagation();
          downloadFile(url, name);
        }}
      >
        <COMMS_SVGS.DownloadIcon />
      </div>
    );
  };

  const onEditMessage = async () => {
    await pubnub.addMessageAction(
      {
        channel: envelope?.channel || '',
        messageTimetoken: String(envelope?.timetoken),
        action: { type: 'updated', value: text },
      },
      function (status, response) {
        console.log(status, response);
      }
    );
    onCloseEdit();
  };

  const renderEditMessage = () => {
    return (
      <div className="pn-msg__bubble__edit">
        <TextInput
          className="pn-msg__bubble__edit__textarea"
          onInputChange={(txt) => setText(txt)}
          onEnterPress={() => {
            onEditMessage();
            onCloseEdit();
          }}
          initialText={text}
        />
        <div className="pn-msg__bubble__edit__options">
          <COMMS_SVGS.CloseCross
            onClick={() => {
              setText(editedText || message?.text);
              onCloseEdit();
            }}
          />
          <COMMS_SVGS.DoneTick onClick={onEditMessage} />
        </div>
      </div>
    );
  };

  const renderTextMessage = () => {
    return isEdit
      ? renderEditMessage()
      : text && <div className="pn-msg__bubble">{text}</div>;
  };

  const renderImageMessages = (file?: Media[]) => {
    // let files: Media[] = [];
    // if (localFiles?.[message?._id]) {
    //   files = localFiles?.[message?._id];
    // } else if (message?.media) {
    //   files = message?.media;
    // }
    const files = file || message?.media || [];

    return (
      <div className="pn-msg__media-wrapper">
        {files?.map((file) => {
          const { cUrl, name, cntType } = file;
          return (
            <div className="pn-msg__image-wrapper">
              <img
                alt={name}
                className={`pn-msg__image ${
                  files.length === 1
                    ? 'pn-msg__image__single'
                    : 'pn-msg__image__multiple'
                }`}
                src={cUrl}
                onClick={() => openFileInNewTab(cUrl, name)}
                onLoad={() => {
                  if (scrolledBottom) scrollToBottom();
                }}
              />
              <DownloadButton url={cUrl} name={name} type={cntType} />
            </div>
          );
        })}
      </div>
    );
  };

  const renderFileMessage = () => {
    if (message?.media) {
      const { media } = message;
      return (
        <div className="pn-msg__media-wrapper">
          {media?.map((file) => {
            const { cUrl, name, cntType } = file;
            return cntType?.startsWith('image') ? (
              renderImageMessages([file])
            ) : (
              <span
                className="pn-msg__document"
                onClick={() => openFileInNewTab(cUrl, name)}
                onLoad={() => {
                  if (scrolledBottom) scrollToBottom();
                }}
              >
                {cntType === 'application/pdf' && (
                  <COMMS_SVGS.PdfIcon className="pn-msg__document__icon" />
                )}
                <div>
                  <div className="pn-msg__document__name">{name}</div>
                  <div className="pn-msg__document__type">
                    {name?.slice(name?.lastIndexOf('.') + 1)?.toUpperCase()}
                  </div>
                </div>
                {!cntType?.startsWith('image') && (
                  <DownloadButton url={cUrl} name={name} type={cntType} />
                )}
              </span>
            );
          })}
        </div>
      );
    }
    return null;
  };

  switch (channelType) {
    case ChannelType.APP: {
      if (
        currentChannel.appId === AppId.order ||
        currentChannel.appId === AppId.claim
      ) {
        return (
          <OrderMessageCard
            //@ts-ignore
            messageData={envelope.message.data?.addInfo}
            appId={appId}
          />
        );
      }
      if (
        currentChannel.appId === AppId.product ||
        currentChannel.appId === AppId.scheme
      ) {
        return <NewProductMessage />;
      }
      return <div> App Channel Message</div>;
    }
    default:
      switch (messageType) {
        case MessageType.IMAGE:
          return (
            <div className="pn-msg__wrapper">
              {renderTextMessage()}
              {renderImageMessages()}
            </div>
          );
        case MessageType.FILE:
          return (
            <div className="pn-msg__wrapper">
              {renderTextMessage()}
              {renderFileMessage()}
            </div>
          );
        default:
          return renderTextMessage();
      }
  }
};
