import { COMMS_SVGS } from '@zonofi/communication-components';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  ChatActionType,
  FileUploadOutput,
  MessageType,
  getDocumentAsync,
} from '@zonofi/shared';
import React, { useMemo, useRef, useState } from 'react';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */
export interface MessageOptionsMenuProps {
  handleFileChange: (val: FileUploadOutput[], type: MessageType) => void;
  openActionDrawer: (type: ChatActionType, subHeading: string | any) => any;
}

export const MessageOptionsMenu: React.FC<MessageOptionsMenuProps> = ({
  handleFileChange,
  openActionDrawer,
}) => {
  const ref = useRef(null);

  const [iconClass, setIconClass] = useState('');
  const currentChannel = useAppSelector(getCurrentChannel);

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

  const subHeading = useMemo(() => {
    return `to ${currentChannel?.channelName}`;
  }, [currentChannel]);

  const OPTIONS = [
    {
      text: 'Send Prices',
      image: <COMMS_SVGS.MsgCatalog />,
      onPress: () => openActionDrawer(ChatActionType.SEND_PRICES, subHeading),
    },
    {
      text: 'Send Schemes',
      image: <COMMS_SVGS.MsgScheme />,
      onPress: () => openActionDrawer(ChatActionType.SEND_SCHEMES, subHeading),
    },
    {
      text: 'Send Orders',
      image: <COMMS_SVGS.Orders />,
      onPress: () => openActionDrawer(ChatActionType.SEND_ORDERS, subHeading),
    },
    {
      text: 'Send Invoices',
      image: <COMMS_SVGS.Invoices />,
      onPress: () => openActionDrawer(ChatActionType.SEND_INVOICES, subHeading),
    },
    {
      text: 'Send Ledgers',
      image: <COMMS_SVGS.Ledgers />,
      onPress: () => openActionDrawer(ChatActionType.SEND_LEDGER, subHeading),
    },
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
        <COMMS_SVGS.AddButton
          className={`options-icon ${iconClass}`}
          style={{ cursor: 'pointer' }}
          width={28}
          height={28}
        />
      }
      on={'click'}
      position={'top left'}
      arrow={false}
      onOpen={() => setIconClass('rotate-45')}
      onClose={() => setIconClass('')}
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
