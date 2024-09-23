import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { ScreenStepper, colors } from '@zonofi/shared';
import * as React from 'react';
import { COMMS_SVGS } from '../../../../assets';
import { Avatar } from '@zonofi/chats-web';

export interface SendPriceListHeaderProps {
  priceStateData: any;
  onChange: (key: string, val: any) => void;
  currentStep: number;
  setCurrentStep: (val: number) => void;
  onCloseActionDrawer: () => void;
}

export default function SendPriceListHeader(props: SendPriceListHeaderProps) {
  const { currentStep, setCurrentStep, onCloseActionDrawer } = props;
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const stepsArray = [
    'Select Products',
    'Set Pricing',
    'Config & Message Preview',
  ];
  return (
    <div className="send-price-list-header">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="title">
          <span className="semi-bold-16">Send Prices to</span>
          <span className="sub-heading semi-bold-16">
            <Avatar size="mini" title={channelName} id={id} emojiId={emojiId} />
            {` ${channelName}`}
          </span>
        </div>
      </div>
      <COMMS_SVGS.CloseCross
        color={colors.gray.primary}
        onClick={onCloseActionDrawer}
        style={{ cursor: 'pointer' }}
      />
    </div>
  );
}
