import React from 'react';
import { MessageType } from '@zonofi/seller-rtk-store';
import { FileUploadOutput } from '@zonofi/common';
import { chatStyles, ChatSVGS } from '../../common';

interface MediaPreviewProps {
  type: MessageType;
  files?: FileUploadOutput[];
  handleRemoveFile?: (i: number) => void;
}

export const MediaPreview: React.FC<MediaPreviewProps> = ({
  files = [],
  handleRemoveFile,
}) => {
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
