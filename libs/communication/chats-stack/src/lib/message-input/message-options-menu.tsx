import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  FileUploadOutput,
  MessageType,
  getDocumentAsync,
} from '@zonofi/shared';
import React, { useRef } from 'react';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */
export interface MessageOptionsMenuProps {
  handleFileChange: (val: FileUploadOutput[], type: MessageType) => void;
}

export const MessageOptionsMenu: React.FC<MessageOptionsMenuProps> = ({
  handleFileChange,
}) => {
  const ref = useRef(null);

  const handleUpload = async (type: MessageType) => {
    const result = await getDocumentAsync({
      type: type === MessageType.IMAGE ? 'image/*' : '*',
      multiple: true,
    });
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = result?.output;
        handleFileChange(files, type);
      }
    }
    ref?.current?.close();
  };

  const OPTIONS = [
    {
      text: 'Upload Image',
      image: <COMMS_SVGS.MsgImage />,
      onPress: () => handleUpload(MessageType.IMAGE),
    },
    {
      text: 'Upload Document',
      image: <COMMS_SVGS.MsgDoc />,
      onPress: () => handleUpload(MessageType.FILE),
    },
  ];

  return (
    <Popup
      ref={ref}
      trigger={<COMMS_SVGS.AddButton className="options-icon" />}
      on={'click'}
      position={'top left'}
      arrow={false}
    >
      <div className="options-menu">
        {OPTIONS.map(({ image, onPress, text }, index) => (
          <div className="item" onClick={onPress} key={index}>
            <span className="image">{image}</span>
            <span className="text">{text}</span>
          </div>
        ))}
      </div>
    </Popup>
  );
};

export default MessageOptionsMenu;
