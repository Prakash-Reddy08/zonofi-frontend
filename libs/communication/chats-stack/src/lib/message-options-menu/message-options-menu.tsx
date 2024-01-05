import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  FileUploadOutput,
  MessageType,
  getDocumentAsync,
} from '@zonofi/shared';
import React, { useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import './message-options-menu.scss';

/* eslint-disable-next-line */
export interface MessageOptionsMenuProps {
  handleFileChange: (val: FileUploadOutput[], type: MessageType) => void;
}

export const MessageOptionsMenu: React.FC<MessageOptionsMenuProps> = ({
  handleFileChange,
}) => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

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
      trigger={
        <div style={{ color: open ? '#4481B4' : '#808285' }}>
          <COMMS_SVGS.AddButton />
        </div>
      }
      on={'click'}
      position={'top right'}
      onOpen={() => setOpen(true)}
      onClose={() => setOpen(false)}
    >
      <div className="pn-options">
        {OPTIONS.map(({ image, onPress, text }) => (
          <div className="pn-options-item" onClick={onPress}>
            <span className="pn-options-item__image">{image}</span>
            <span className="pn-options-item__text">{text}</span>
          </div>
        ))}
      </div>
    </Popup>
  );
};

export default MessageOptionsMenu;
