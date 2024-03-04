import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  dispatch,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  ChatActionType,
  FileUploadOutput,
  getDocumentAsync,
} from '@zonofi/shared';
import React, { useRef, useState } from 'react';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */
export interface MessageOptionsMenuProps {
  handleFileChange: (val: FileUploadOutput[]) => void;
}

export const MessageOptionsMenu: React.FC<MessageOptionsMenuProps> = ({
  handleFileChange,
}) => {
  const ref = useRef(null);

  const [iconClass, setIconClass] = useState('');

  const openActionDrawer = (type: ChatActionType) => {
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: type,
        suggestions: [],
      })
    );
  };

  const handleUpload = async () => {
    const result = await getDocumentAsync({
      type: '*',
      multiple: true,
    });
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = result?.output;
        handleFileChange(files);
      }
    }
    ref?.current?.close();
  };

  const OPTIONS = [
    {
      text: 'Send Prices',
      image: <COMMS_SVGS.MsgCatalog />,
      onPress: () => openActionDrawer(ChatActionType.SEND_PRICES),
    },
    {
      text: 'Send Schemes',
      image: <COMMS_SVGS.MsgScheme />,
      onPress: () => openActionDrawer(ChatActionType.SEND_SCHEMES),
    },
    {
      text: 'Send Orders',
      image: <COMMS_SVGS.Orders />,
      onPress: () => openActionDrawer(ChatActionType.SEND_ORDERS),
    },
    {
      text: 'Send Invoices',
      image: <COMMS_SVGS.Invoices />,
      onPress: () => openActionDrawer(ChatActionType.SEND_INVOICES),
    },
    {
      text: 'Send Ledgers',
      image: <COMMS_SVGS.Ledgers />,
      onPress: () => openActionDrawer(ChatActionType.SEND_LEDGER),
    },
    {
      text: 'Upload Media',
      image: <COMMS_SVGS.UploadArrow />,
      onPress: handleUpload,
    },
  ];

  const loggedInUser = useGetLoggedInUserType();

  const closePopUpAndContinue = (onClickOption) => {
    setIconClass('');
    onClickOption();
  };

  return (
    <Popup
      open={iconClass?.length !== 0}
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
      closeOnDocumentClick={true}
    >
      <div className="options-menu">
        {loggedInUser !== 'distributor' ? (
          OPTIONS.map(({ image, onPress, text }, index) => (
            <div
              className="item"
              onClick={() => closePopUpAndContinue(onPress)}
              key={index}
            >
              <span className="image">{image}</span>
              <span className="text">{text}</span>
            </div>
          ))
        ) : (
          <div
            className="item"
            onClick={() => closePopUpAndContinue(OPTIONS[5].onPress)}
            key={5}
          >
            <span className="image">{OPTIONS[5].image}</span>
            <span className="text">{OPTIONS[5].text}</span>
          </div>
        )}
      </div>
    </Popup>
  );
};

export default MessageOptionsMenu;
