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
  ThemeContext,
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
  const { theme } = React.useContext(ThemeContext);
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
      text: 'Create Order',
      image: <COMMS_SVGS.CreateOrdersIcon />,
      onPress: () => openActionDrawer(ChatActionType.SEND_ORDERS),
    },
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
      text: 'Send Invoices',
      image: <COMMS_SVGS.Invoices />,
      onPress: () => openActionDrawer(ChatActionType.SEND_INVOICES),
    },
    {
      text: 'Send Ledger',
      image: <COMMS_SVGS.Ledgers />,
      onPress: () => openActionDrawer(ChatActionType.SEND_LEDGER),
    },
    {
      text: 'Send Payment Link',
      image: <COMMS_SVGS.SendPaymentLinkIcon />,
      onPress: () => {},
    },
    {
      text: 'Send Campaign',
      image: <COMMS_SVGS.SendCampaignIcon />,
      onPress: () => {},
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
          style={{ cursor: 'pointer', color: theme.secondary }}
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
          <>
            <div
              className="item"
              onClick={() => closePopUpAndContinue(OPTIONS[5].onPress)}
              key={5}
            >
              <span className="image">{OPTIONS[5].image}</span>
              <span className="text">{OPTIONS[5].text}</span>
            </div>
            <div
              className="item"
              onClick={() => closePopUpAndContinue(OPTIONS[7].onPress)}
              key={7}
            >
              <span className="image">{OPTIONS[7].image}</span>
              <span className="text">{OPTIONS[7].text}</span>
            </div>
          </>
        )}
      </div>
    </Popup>
  );
};

export default MessageOptionsMenu;
