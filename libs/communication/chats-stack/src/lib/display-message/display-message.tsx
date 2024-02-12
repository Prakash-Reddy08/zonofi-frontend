import { COMMS_SVGS, extractLinks } from '@zonofi/communication-components';
import {
  AppId,
  MessageType,
  downloadFile,
  openFileInNewTab,
  ChannelTypeEnum,
} from '@zonofi/shared';
import React, { useMemo, useState } from 'react';
import './display-message.scss';
import {
  Media,
  MessageEnvelope,
  OrderMessage,
  getAllChannelsAndThreads,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  NewProductMessage,
  OrderMessageCard,
} from '@zonofi/comms-channels-stack';
import { TextInput } from '../text-input';
import { usePubNub } from 'pubnub-react';
import Parser from 'html-react-parser';
import { OrderCard } from '../order-card';

interface DisplayMessageProps {
  messageType: MessageType;
  isEdit: boolean;
  envelope: MessageEnvelope;
  onCloseEdit?: () => void;
  scrollToBottom?: () => void;
}

export const DisplayMessage: React.FC<DisplayMessageProps> = ({
  messageType,
  isEdit,
  envelope,
  onCloseEdit,
  scrollToBottom,
}) => {
  const pubnub = usePubNub();
  const { message, actions, channel, timetoken } = envelope;
  const currentChannel = useAppSelector(getAllChannelsAndThreads)?.[channel];
  const appId = currentChannel?.appId as AppId;
  const channelType = currentChannel?.type;
  const initialMediaIds = Object.keys(actions?.['deletedMedia'] || {});
  const messageUpdated = actions?.['updated'] || {};

  const editTimeToken = Object.values(messageUpdated)?.[0]?.[0].actionTimetoken;

  const editedText = (
    Object.entries(actions?.['updated'] || {}).pop() || []
  ).shift() as string;

  const initialText = message?.text || '';

  const [text, setText] = useState(message?.text || '');

  const [mediaIds, setMediaIds] = useState<string[]>(initialMediaIds);

  React.useEffect(() => {
    if (editedText && editedText !== text) {
      setText(editedText);
    }
  }, [editedText, text]);

  const media = useMemo(
    () => message?.media?.filter((f) => !mediaIds?.includes(f._id)),
    [mediaIds, message?.media]
  );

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

  const RemoveButton = ({ id, isImage }) => {
    return (
      <COMMS_SVGS.XCircleIcon
        className={`pn-msg__media-edit__remove ${
          isImage
            ? 'pn-msg__media-edit__remove__image'
            : 'pn-msg__media-edit__remove__document'
        }`}
        onClick={() => setMediaIds((prev) => [...prev, id])}
      />
    );
  };

  const deleteMediaAction = async (mediaId: string) => {
    await pubnub.addMessageAction({
      channel: channel || '',
      messageTimetoken: String(timetoken),
      action: { type: 'deletedMedia', value: mediaId },
    });
  };

  const onEditMessage = async () => {
    try {
      if (text !== initialText) {
        if (editedText) {
          await pubnub.removeMessageAction({
            channel: channel || '',
            messageTimetoken: String(timetoken),
            actionTimetoken: String(editTimeToken),
          });
        }
        await pubnub.addMessageAction({
          channel: channel || '',
          messageTimetoken: String(timetoken),
          action: { type: 'updated', value: text },
        });
      }
      if (mediaIds?.length !== initialMediaIds?.length) {
        await Promise.all(
          mediaIds
            .filter((x) => !initialMediaIds.includes(x))
            .map(deleteMediaAction)
        );
      }
      onCloseEdit();
    } catch (e) {
      console.error(e);
    }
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
          rows={Math.ceil(initialText?.length / 100) || 1}
        />
        <div className="pn-msg__bubble__edit__options">
          <COMMS_SVGS.CloseCross
            className="cross-icon"
            onClick={() => {
              setText(editedText || message?.text);
              setMediaIds(initialMediaIds);
              onCloseEdit();
            }}
          />
          <COMMS_SVGS.DoneTick onClick={onEditMessage} />
        </div>
      </div>
    );
  };

  const renderTextMessage = () => {
    const links = extractLinks(text);
    let messageText = text;
    if (links) {
      links.forEach(function (link) {
        const anchorTag =
          '<a href="' + link + '" target="_blank">' + link + '</a>';
        messageText = messageText.replace(link, anchorTag);
      });
    }

    return isEdit
      ? renderEditMessage()
      : text && <div className="pn-msg__bubble">{Parser(messageText)}</div>;
  };

  const renderImageMessages = (file?: Media[]) => {
    const files = file || media || [];

    return (
      <div className="pn-msg__media-wrapper">
        {files?.map((file) => {
          const { cUrl, name, cntType, _id, path } = file;
          return (
            <div
              className={`pn-msg__image-wrapper ${
                isEdit ? 'pn-msg__media-edit' : ''
              }`}
            >
              <img
                alt={name}
                className={`pn-msg__image ${
                  media?.length === 1
                    ? 'pn-msg__image__single'
                    : 'pn-msg__image__multiple'
                }`}
                src={path || cUrl}
                onClick={() => !isEdit && openFileInNewTab(path || cUrl, name)}
                onLoad={scrollToBottom}
              />
              {isEdit ? (
                <RemoveButton id={_id} isImage={true} />
              ) : (
                <DownloadButton url={path || cUrl} name={name} type={cntType} />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderFileMessage = () => {
    return (
      <div className="pn-msg__media-wrapper">
        {media?.map((file) => {
          const { cUrl, name, cntType, _id, path } = file;
          return cntType?.startsWith('image') ? (
            renderImageMessages([file])
          ) : (
            <span
              className={`pn-msg__document  ${
                isEdit ? 'pn-msg__media-edit' : ''
              }`}
              onClick={() => !isEdit && openFileInNewTab(path || cUrl, name)}
              onLoad={scrollToBottom}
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
              {isEdit ? (
                <RemoveButton id={_id} isImage={false} />
              ) : (
                !cntType?.startsWith('image') && (
                  <DownloadButton
                    url={path || cUrl}
                    name={name}
                    type={cntType}
                  />
                )
              )}
            </span>
          );
        })}
      </div>
    );
  };

  switch (channelType) {
    case ChannelTypeEnum.APP: {
      if (
        currentChannel.appId === AppId.order ||
        currentChannel.appId === AppId.claim
      ) {
        return (
          <OrderMessageCard
            messageData={(envelope.message.data as OrderMessage)?.addInfo}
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
    case ChannelTypeEnum.CUSTOMERTHREAD:
      return (
        <div className="pn-msg__wrapper">
          {renderTextMessage()}
          {envelope.message.data && (
            <OrderCard
              data={(envelope.message.data as OrderMessage)?.addInfo}
            />
          )}
        </div>
      );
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
