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
import { COMMS_SVGS } from '@zonofi/communication-components';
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
  return (
    <div className="chat-acion-send-price-list-header">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          className="title"
          style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <div>
            <img
              src={ChatSVGS.BackIcon}
              style={{ width: 24, height: 24, cursor: 'pointer' }}
              onClick={() => {
                if (currentStep === 2 || currentStep === 1) {
                  setCurrentStep(currentStep - 1);
                }
              }}
            ></img>
          </div>
          <span className="semi-bold-16">Send Prices to</span>
          <span className="sub-heading semi-bold-16">
            <Avatar size="mini" title={channelName} id={id} emojiId={emojiId} />
            {` ${channelName}`}
          </span>
        </div>
        <ScreenStepper
          steps={['Select Products', 'Set Pricing', 'Config & Message Preview']}
          activeStep={priceStateData.activeStep}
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
