import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  ScreenStepper,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import * as React from 'react';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { Avatar, ChatSVGS } from '@zonofi/chats-web';

export interface SendPriceListHeaderProps {
  priceStateData: any;
  onChange: (key: string, val: any) => void;
  currentStep: number;
  setCurrentStep: (val: number) => void;
}

export default function SendPriceListHeader(props: SendPriceListHeaderProps) {
  const { priceStateData, currentStep, setCurrentStep } = props;
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId, customerId } = currentChannel || {};

  const onCloseActionDrawer = () => {
    dispatch(closeChatActionDrawer());
  };
  const stepsArray = [
    'Select Products',
    'Set Pricing',
    'Config & Message Preview',
  ];
  return (
    <div className="chat-acion-send-price-list-header">
      {stepsArray[currentStep] !== 'Select Products' && (
        <div
          onClick={() => {
            if (currentStep === 2 || currentStep === 1) {
              setCurrentStep(currentStep - 1);
            }
          }}
        >
          <COMMS_SVGS.RightArrow
            style={{ rotate: '180deg', height: '24px' }}
            width={18}
          />
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          className="title"
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <span className="semi-bold-16">Send Prices to</span>
          <span className="sub-heading semi-bold-16">
            <Avatar size="mini" title={channelName} id={id} emojiId={emojiId} />
            {` ${channelName}`}
          </span>
        </div>
        <ScreenStepper
          steps={stepsArray}
          activeStep={stepsArray[currentStep]}
        />
      </div>
      <COMMS_SVGS.CloseCross
        color={colors.gray.primary}
        onClick={onCloseActionDrawer}
        style={{ cursor: 'pointer' }}
      />
    </div>
  );
}
