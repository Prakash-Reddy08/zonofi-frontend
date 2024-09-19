import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { ScreenStepper, colors } from '@zonofi/shared';
import * as React from 'react';
import { COMMS_SVGS } from '../../../../assets';
import { Avatar } from '@zonofi/chats-web';
import { Button } from '@mui/material';
import './../chat-action-send-price-list-drawer.scss';

export interface SendPriceListHeaderProps {
  priceStateData: any;
  onChange: (key: string, val: any) => void;
  currentStep: number;
  setCurrentStep: (val: number) => void;
  onCloseActionDrawer: () => void;
  setSearchAndAddProductsDrawerOpen: (val: boolean) => void;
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
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Button
          onClick={() => {
            props?.setSearchAndAddProductsDrawerOpen(true);
          }}
          className="semi-bold-14"
          style={{
            display: 'flex',
            alignItems: 'center',
            color: '#32A7E8',
            marginRight: 12,
            textTransform: 'none',
            paddingLeft: 12,
          }}
          variant="outlined"
        >
          {' '}
          <COMMS_SVGS.Search style={{ marginRight: 12 }} color="#32A7E8" />
          Add Products
        </Button>
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={onCloseActionDrawer}
          style={{ cursor: 'pointer' }}
        />
      </div>
    </div>
  );
}
