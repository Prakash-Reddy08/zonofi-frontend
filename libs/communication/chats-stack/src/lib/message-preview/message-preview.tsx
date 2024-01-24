import React from 'react';
import './message-preview.scss';
import { FileUploadOutput, MessageType } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface MessagePreviewProps {
  type: MessageType;
  files?: FileUploadOutput[];
  handleRemoveFile?: (i: number) => void;
}

export const MessagePreview: React.FC<MessagePreviewProps> = ({
  type,
  files = [],
  handleRemoveFile,
}) => {
  const removeItem = (index: number) => {
    return (
      <COMMS_SVGS.XCircleIcon
        className="pn-preview__remove"
        onClick={() => handleRemoveFile(index)}
      />
    );
  };

  switch (type) {
    case MessageType.FILE:
      return (
        <div className="pn-preview">
          {files?.map((file, index) =>
            file.file.type?.startsWith('image') ? (
              <span className="pn-preview__item pn-preview-image">
                <img
                  className="pn-preview-image"
                  src={file.uri as string}
                  alt={file.name}
                />
                {removeItem(index)}
              </span>
            ) : (
              <span className="pn-preview__item pn-preview-document">
                {file.file.type === 'application/pdf' && (
                  <COMMS_SVGS.PdfIcon className="pn-preview-document__icon" />
                )}
                <div>
                  <div className="pn-preview-document__name">{file.name}</div>
                  <div className="pn-preview-document__type">
                    {file.name
                      .slice(file.name.lastIndexOf('.') + 1)
                      ?.toUpperCase()}
                  </div>
                </div>
                {removeItem(index)}
              </span>
            )
          )}
        </div>
      );

    case MessageType.IMAGE:
      return (
        <div className="pn-preview">
          {files?.map((file, index) => (
            <span className="pn-preview__item pn-preview-image">
              <img
                className="pn-preview-image"
                src={file.uri as string}
                alt={file.name}
              />
              {removeItem(index)}
            </span>
          ))}
        </div>
      );

    default:
      return null;
  }
};
