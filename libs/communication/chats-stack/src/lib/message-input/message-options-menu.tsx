import { ChatActionType, FileUploadOutput } from '@zonofi/common';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  dispatch,
  getCurrentChannel,
  getSelectedThreadCustomer,
  updateChatActionDrawer,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  ToastType,
  TostMsg,
  getDocumentAsync,
} from '@zonofi/shared';
import React, { useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */
export interface MessageOptionsMenuProps {
  handleFileChange: (val: FileUploadOutput[]) => void;
  disabled?: boolean;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  isMember?: boolean;
}

export const MessageOptionsMenu: React.FC<MessageOptionsMenuProps> = ({
  handleFileChange,
  disabled = false,
  setToastMsg,
  isMember,
}) => {
  const ref = useRef(null);
  const { theme } = React.useContext(ThemeContext);
  const [iconClass, setIconClass] = useState('');
  const loggedInUser = useGetLoggedInUserType();
  const selectedCustomer = useAppSelector(getSelectedThreadCustomer);
  const isActive = selectedCustomer?.data
    ? selectedCustomer?.data?.isActive === 1
      ? true
      : false
    : true;

  const location = useLocation();
  const isChannelsPage = location.pathname.includes('communication');

  const currentChannel = useAppSelector(getCurrentChannel);
  const { customerId } = currentChannel || {};

  const openActionDrawer = (type: ChatActionType) => {
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: type,
        customerId: customerId,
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

  const MESSAGEOPTIONS: Record<
    string,
    { text: string; image: JSX.Element; onPress: () => void }
  > = {
    createOrder: {
      text: 'Create Order',
      image: <COMMS_SVGS.CreateOrdersIcon className="image" />,
      onPress: () => !isMember && openActionDrawer(ChatActionType.SEND_ORDERS),
    },
    sendPrice: {
      text: 'Send Prices',
      image: <COMMS_SVGS.MsgCatalog className="image" />,
      onPress: () => !isMember && openActionDrawer(ChatActionType.SEND_PRICES),
    },
    sendSchemes: {
      text: 'Send Schemes',
      image: <COMMS_SVGS.MsgScheme className="image" />,
      onPress: () => {
        // openActionDrawer(ChatActionType.SEND_SCHEMES)
      },
    },
    sendInvoices: {
      text: 'Send Invoices',
      image: <COMMS_SVGS.Invoices className="image" />,
      onPress: () =>
        !isMember && openActionDrawer(ChatActionType.SEND_INVOICES),
    },
    sendLedger: {
      text: 'Send Ledger',
      image: <COMMS_SVGS.Ledgers className="image" />,
      onPress: () => {
        if (isActive) {
          !isMember && openActionDrawer(ChatActionType.SEND_LEDGER);
        } else {
          setToastMsg({
            toast: true,
            toastType: ToastType.ERROR,
            msg: `${currentChannel?.channelName ?? 'customer'} is Locked`,
            title: `Error`,
          });
        }
      },
    },
    sendPaymentRequest: {
      text: 'Send Payment Request',
      image: <COMMS_SVGS.PaymentIcon className="image" />,
      onPress: () =>
        !isMember && openActionDrawer(ChatActionType.SEND_PAYMENT_REQUEST),
    },
    // sendCampaigns: {
    //   text: 'Send Campaign',
    //   image: <COMMS_SVGS.CampaignIcon className="image" />,
    //   onPress: () =>
    //     !isMember && openActionDrawer(ChatActionType.SEND_CAMPAIGNS),
    // },
    sendTemplate: {
      text: 'Send Template',
      image: <COMMS_SVGS.MsgScheme className="image" />,
      onPress: () =>
        !isMember && openActionDrawer(ChatActionType.SEND_TEMPLATE),
    },

    uploadInvoice: {
      text: 'Upload Invoice',
      image: <COMMS_SVGS.UploadArrow className="image" color="#808285" />,
      onPress: () =>
        !isMember && openActionDrawer(ChatActionType.CREATE_INVOICE_ACTION),
    },
    uploadMedia: {
      text: 'Upload Media',
      image: <COMMS_SVGS.UploadArrow className="image" color="#808285" />,
      onPress: handleUpload,
    },
  };

  let OPTIONS = [];
  if (disabled) {
    OPTIONS = [MESSAGEOPTIONS['sendTemplate']];
  } else if (loggedInUser === 'distributor') {
    OPTIONS = [MESSAGEOPTIONS['uploadMedia']];
  } else if (!isChannelsPage) {
    OPTIONS = Object.values(MESSAGEOPTIONS);
  } else {
    const requiredKeys = [
      'sendPrice',
      'sendSchemes',
      'sendTemplate',
      'uploadMedia',
    ];
    OPTIONS = Object.entries(MESSAGEOPTIONS)
      .filter(([k]) => requiredKeys.includes(k))
      .map(([, v]) => v);
  }

  const closePopUpAndContinue = (onClickOption: () => void) => {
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
        {OPTIONS.map(({ image, onPress, text }, index) => {
          let isOptionDisabled = false;
          isOptionDisabled = ['Send Schemes'].includes(text);
          if (isMember && !['Upload Media'].includes(text)) {
            isOptionDisabled = true;
          }

          return (
            <div
              className="item"
              onClick={() => closePopUpAndContinue(onPress)}
              key={index}
              style={
                isOptionDisabled
                  ? { cursor: 'not-allowed' }
                  : {
                      cursor: 'pointer',
                    }
              }
            >
              {image}
              <span
                className="comms-font-size-regular text"
                style={
                  isOptionDisabled
                    ? {
                        ...theme.fontConfig.regular,
                        color: 'gray',
                      }
                    : { ...theme.fontConfig.regular }
                }
              >
                {text}
              </span>
            </div>
          );
        })}
      </div>
    </Popup>
  );
};

export default MessageOptionsMenu;
