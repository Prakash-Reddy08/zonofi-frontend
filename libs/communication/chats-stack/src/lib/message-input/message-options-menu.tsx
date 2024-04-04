import { COMMS_SVGS } from '@zonofi/communication-components';
import { dispatch, updateChatActionDrawer } from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  ChatActionType,
  FileUploadOutput,
  ThemeContext,
  getDocumentAsync,
} from '@zonofi/shared';
import React, { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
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

  const location = useLocation();
  const isChannelsPage = location.pathname.includes('communication');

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

  let OPTIONS = [];
  if (!isChannelsPage) {
    OPTIONS = [
      {
        text: 'Create Order',
        image: <COMMS_SVGS.CreateOrdersIcon className="image" />,
        onPress: () => openActionDrawer(ChatActionType.SEND_ORDERS),
      },
      {
        text: 'Send Prices',
        image: <COMMS_SVGS.MsgCatalog className="image" />,
        onPress: () => openActionDrawer(ChatActionType.SEND_PRICES),
      },
      {
        text: 'Send Schemes',
        image: <COMMS_SVGS.MsgScheme className="image" />,
        onPress: () => openActionDrawer(ChatActionType.SEND_SCHEMES),
      },

      {
        text: 'Send Invoices',
        image: <COMMS_SVGS.Invoices className="image" />,
        onPress: () => openActionDrawer(ChatActionType.SEND_INVOICES),
      },
      {
        text: 'Send Ledger',
        image: <COMMS_SVGS.Ledgers className="image" />,
        onPress: () => openActionDrawer(ChatActionType.SEND_LEDGER),
      },
      {
        text: 'Send Payment Request',
        image: <COMMS_SVGS.PaymentIcon className="image" />,
        onPress: () => openActionDrawer(ChatActionType.SEND_PAYMENT_REQUEST),
      },
      {
        text: 'Send Template',
        image: <COMMS_SVGS.MsgScheme className="image" />,
        onPress: () => openActionDrawer(ChatActionType.SEND_TEMPLATE),
      },

      {
        text: 'Upload Media',
        image: <COMMS_SVGS.UploadArrow className="image" color="#808285" />,
        onPress: handleUpload,
      },
    ];
  } else {
    OPTIONS = [
      {
        text: 'Send Prices',
        image: <COMMS_SVGS.MsgCatalog className="image" />,
        onPress: () => openActionDrawer(ChatActionType.SEND_PRICES),
      },
      {
        text: 'Send Schemes',
        image: <COMMS_SVGS.MsgScheme className="image" />,
        onPress: () => openActionDrawer(ChatActionType.SEND_SCHEMES),
      },
      {
        text: 'Upload Media',
        image: <COMMS_SVGS.UploadArrow className="image" color="#808285" />,
        onPress: handleUpload,
      },
    ];
  }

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
      on={['click', 'hover']}
      position={'top left'}
      arrow={false}
      onOpen={() => setIconClass('rotate-45')}
      onClose={() => setIconClass('')}
      closeOnDocumentClick={true}
    >
      <div className="options-menu" style={{ marginBottom: 8 }}>
        {loggedInUser !== 'distributor' ? (
          OPTIONS.map(({ image, onPress, text }, index) => (
            <div
              className="item"
              onClick={() => closePopUpAndContinue(onPress)}
              key={index}
            >
              {image}
              <span
                className="text comms-font-size-regular"
                style={theme.fontConfig.regular}
              >
                {text}
              </span>
            </div>
          ))
        ) : (
          <div
            className="item"
            onClick={() =>
              closePopUpAndContinue(OPTIONS[OPTIONS.length - 1].onPress)
            }
            key={OPTIONS.length - 1}
          >
            <span className="image">{OPTIONS[OPTIONS.length - 1]?.image}</span>
            <span className="text">{OPTIONS[OPTIONS.length - 1]?.text}</span>
          </div>
        )}
      </div>
    </Popup>
  );
};

export default MessageOptionsMenu;
