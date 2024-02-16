import React from 'react';
import { FileUploadOutput, MessageType } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';

interface MessagePreviewProps {
  type: MessageType;
  files?: FileUploadOutput[];
  handleRemoveFile?: (i: number) => void;
}

export const MessagePreview: React.FC<MessagePreviewProps> = ({
  files = [],
  handleRemoveFile,
}) => {
  return (
    <div className="msg-preview">
      {files?.map((file, index) => {
        const {
          name,
          uri,
          file: { type },
        } = file;
        return (
          <span
            key={index}
            className={`item ${
              type.startsWith('image') ? 'image' : 'document'
            }`}
          >
            {type === 'application/pdf' && (
              <COMMS_SVGS.PdfIcon className="icon" />
            )}
            {type.startsWith('image') ? (
              <img src={uri as string} alt={name} />
            ) : (
              <div>
                <div className="name">{name}</div>
                <div className="type">
                  {name.slice(name.lastIndexOf('.') + 1)?.toUpperCase()}
                </div>
              </div>
            )}
            <COMMS_SVGS.XCircleIcon
              className="remove"
              onClick={() => handleRemoveFile && handleRemoveFile(index)}
            />
          </span>
        );
      })}
    </div>
  );
};
