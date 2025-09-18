import React from 'react';
import { FileUploadOutput } from '@zonofi/simulator-common';
import { chatStyles, ChatSVGS } from '@zonofi/simulator-chats-common';

interface MediaPreviewProps {
  files?: FileUploadOutput[];
  handleRemoveFile?: (i: number) => void;
}

export const MediaPreview: React.FC<MediaPreviewProps> = ({
  files = [],
  handleRemoveFile,
}) => {
  if (files.length === 0) return null;

  return (
    <div className="media-preview">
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
            {/* {type === 'application/pdf' && (
              <COMMS_SVGS.PdfIcon className="icon" />
            )} */}
            {type.startsWith('image') ? (
              <img src={uri as string} alt={name} />
            ) : (
              <div>
                <div
                  className="name comms-font-size-regular"
                  style={chatStyles.fontSemiBold14Primary}
                >
                  {name?.length > 10 ? name?.substring(0, 8) + '...' : name}
                </div>
                <div
                  className="type comms-font-size-small"
                  style={chatStyles.fontRegular12Secondary}
                >
                  {name.slice(name.lastIndexOf('.') + 1)?.toUpperCase()}
                </div>
              </div>
            )}
            <ChatSVGS.CloseCircle
              className="remove"
              onClick={() => handleRemoveFile && handleRemoveFile(index)}
            />
          </span>
        );
      })}
    </div>
  );
};
