import React, { useCallback } from 'react';
import { Media } from '@zonofi/seller-rtk-store';
import { downloadFile, openFileInNewTab } from '@zonofi/shared';
import TextMessage from './text-message';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface MediaMessageProps {
  text?: string;
  mediaUrl?: string;

  media: Media[];
  scrollToBottom?: () => void;
  className: string;
  allowActions?: boolean;
  isEdit: boolean;
  onRemoveMedia?: (id: string) => void;
  onConfirm?: (txt: string) => void;
  onCancel?: () => void;
}

const MediaMessage: React.FC<MediaMessageProps> = ({
  text = '',
  mediaUrl,
  media = [],
  scrollToBottom,
  className,
  allowActions = false,
  isEdit,
  onConfirm,
  onCancel,
  onRemoveMedia,
}) => {
  const handleClick = useCallback(
    (path: string, name: string) => {
      if (!isEdit) {
        openFileInNewTab(path, name);
      }
    },
    [isEdit]
  );

  const imageFileTypes = [
    'svg',
    'gif',
    'jpeg',
    'jpg',
    'png',
    'webp',
    'bmp',
    'whatsapp-image',
    'sendPaymentRequestQR',
  ];

  return (
    <>
      <div className="media-wrapper">
        {mediaUrl ? (
          <RenderImageMessage
            key={''}
            file={{ cntType: '', cUrl: mediaUrl, name: '' }}
            scrollToBottom={scrollToBottom}
            allowActions={false}
            isEdit={false}
            onClick={handleClick}
            className={'single'}
          />
        ) : (
          media.map((file) =>
            imageFileTypes?.includes(file.cntType) ||
            file.cntType.startsWith('image') ? (
              <RenderImageMessage
                key={file._id}
                file={file}
                scrollToBottom={scrollToBottom}
                allowActions={allowActions}
                isEdit={isEdit}
                onRemoveMedia={onRemoveMedia}
                onClick={handleClick}
                className={media.length === 1 ? 'single' : 'multiple'}
              />
            ) : (
              <RenderFileMessage
                key={file._id}
                file={file}
                scrollToBottom={scrollToBottom}
                allowActions={allowActions}
                isEdit={isEdit}
                onRemoveMedia={onRemoveMedia}
                onClick={handleClick}
              />
            )
          )
        )}
      </div>
      <TextMessage
        text={text}
        className={className}
        isEdit={isEdit}
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    </>
  );
};

interface RenderImageMessageProps {
  file: Media;
  className: 'single' | 'multiple';
  scrollToBottom?: () => void;
  allowActions: boolean;
  isEdit: boolean;
  onRemoveMedia?: (id: string) => void;
  onClick: (path: string, name: string) => void;
}

const RenderImageMessage: React.FC<RenderImageMessageProps> = ({
  file,
  className,
  scrollToBottom,
  allowActions,
  isEdit,
  onRemoveMedia,
  onClick,
}) => {
  const { path, name, _id, cntType } = file;

  return (
    <div className="image-wrapper">
      <img
        alt={name}
        className={className}
        src={path || file.cUrl}
        onClick={() => onClick(path || file.cUrl, name)}
        onLoad={scrollToBottom}
      />
      {allowActions &&
        (isEdit ? (
          <RemoveButton id={_id} type={cntType} onRemove={onRemoveMedia} />
        ) : (
          <DownloadButton url={path || file.cUrl} name={name} type={cntType} />
        ))}
    </div>
  );
};

interface RenderFileMessageProps {
  file: Media;
  scrollToBottom?: () => void;
  allowActions: boolean;
  isEdit: boolean;
  onRemoveMedia?: (id: string) => void;
  onClick: (path: string, name: string) => void;
}

const RenderFileMessage: React.FC<RenderFileMessageProps> = ({
  file,
  scrollToBottom,
  allowActions,
  isEdit,
  onRemoveMedia,
  onClick,
}) => {
  const { path, name, _id, cntType } = file;

  return (
    <div
      className="file-wrapper"
      onClick={() => onClick(path || file.cUrl || '', name)}
      onLoad={scrollToBottom}
    >
      {cntType === 'application/pdf' && <COMMS_SVGS.PdfIcon className="icon" />}
      <div>
        <div className="name">{name}</div>
        <div className="type">
          {name?.slice(name?.lastIndexOf('.') + 1)?.toUpperCase()}
        </div>
      </div>
      {allowActions &&
        (isEdit ? (
          <RemoveButton id={_id} type={cntType} onRemove={onRemoveMedia} />
        ) : (
          <DownloadButton url={path || file.cUrl} name={name} type={cntType} />
        ))}
    </div>
  );
};

const DownloadButton: React.FC<{ url: string; name: string; type: string }> = ({
  url,
  name,
  type,
}) => (
  <div
    className={`downloadIcon ${type?.startsWith('image') ? 'image' : 'file'}`}
    onClick={(e) => {
      e.stopPropagation();
      downloadFile(url, name);
    }}
  >
    <COMMS_SVGS.DownloadIcon />
  </div>
);

const RemoveButton: React.FC<{
  id: string;
  type: string;
  onRemove: (id: string) => void;
}> = ({ id, type, onRemove }) => (
  <COMMS_SVGS.XCircleIcon
    className={`remove ${type.startsWith('image') ? 'image' : 'file'}`}
    onClick={() => onRemove(id)}
  />
);

export default MediaMessage;
