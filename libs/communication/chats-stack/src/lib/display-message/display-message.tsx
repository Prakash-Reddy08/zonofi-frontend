import {
  COMMS_SVGS,
  MessageEnvelope,
  MessageFile,
  MessagePayload,
} from '@zonofi/communication-components';
import { AppId, ChannelType, MessageType, downloadFile } from '@zonofi/shared';
import Pubnub from 'pubnub';
import React, { useRef, useState, KeyboardEvent, ChangeEvent } from 'react';
import './display-message.scss';
import { Channel } from '@zonofi/seller-rtk-store';
import { NewProductMessage, OrderMessage } from '@zonofi/comms-channels-stack';

interface DisplayMessageProps {
  messageType: MessageType;
  isEdit: boolean;
  envelope: MessageEnvelope;
  localFiles: { [messageId: string]: MessageFile[] };
  pubnub: Pubnub;
  onCloseEdit?: () => void;
  channel: Channel;
}

export const DisplayMessage: React.FC<DisplayMessageProps> = ({
  messageType,
  isEdit,
  envelope,
  localFiles,
  pubnub,
  onCloseEdit,
  channel,
}) => {
  const actions = envelope.actions;
  const appId = channel.appId as AppId;
  const channelType = channel.type as ChannelType;
  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;
  const message = envelope.message as MessagePayload;
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState(editedText || message?.text);

  const openFile = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.download = filename;
    link.click();
  };

  const DownloadButton = ({ url, name }) => {
    return (
      <div
        className={`pn-msg__downloadIcon ${
          messageType === MessageType.IMAGE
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

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const { value: newText } = event.target;
      setText(newText);
    } catch (e) {
      console.error(e);
    }
  };

  const handleKeyPress = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    try {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        onEditMessage();
        setText('');
        onCloseEdit();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const renderEditMessage = () => {
    return (
      <div className="pn-msg__bubble__edit">
        <textarea
          className="pn-msg__bubble__edit__textarea"
          data-testid="message-input"
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          ref={inputRef}
          rows={1}
          value={text}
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

  const renderImageMessages = () => {
    let files: MessageFile[] = [];
    if (localFiles?.[message?._id]) {
      files = localFiles?.[message?._id];
    } else if (message?.media) {

      files = message?.media.map((x) => ({
        name: x.name,
        type: x.cntType,
        url: x.cUrl
      }))
    }

    return (
      <div className="pn-msg__media-wrapper">
        {files?.map((file) => {
          const { url, name } = file;
          return (
            <div className="pn-msg__image-wrapper">
              <img
                alt={name}
                className={`pn-msg__image ${
                  files.length === 1
                    ? 'pn-msg__image__single'
                    : 'pn-msg__image__multiple'
                }`}
                src={url}
                onClick={() => openFile(url, name)}
              />
              <DownloadButton url={url} name={name} />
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
            return (
              <span
                className="pn-msg__document"
                onClick={() => openFile(cUrl, name)}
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
                <DownloadButton url={cUrl} name={name} />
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
      if (channel.appId === AppId.order || channel.appId === AppId.claim) {
        return <OrderMessage appId={appId} />;
      }
      if (channel.appId === AppId.product || channel.appId === AppId.scheme) {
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
