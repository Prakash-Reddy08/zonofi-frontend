import { COMMS_SVGS } from '@zonofi/communication-components';
import React from 'react';
import { Avatar } from '../avatar';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

interface WelcomeMessageProps {
  addCustomerModal?: () => void;
}

export const AppChannelWelcomeMessage: React.FC<WelcomeMessageProps> = ({
  addCustomerModal,
}) => {
  const channelName = useAppSelector(getCurrentChannel)?.channelName;

  return (
    <div className="pn-msg-welcome">
      <Avatar size="large" id={channelName} />
      <div className="pn-msg-welcome__header">
        Welcome to
        <span className="pn-msg-welcome__header__highlight">
          &nbsp;{channelName}&nbsp;
        </span>{' '}
        channel!
      </div>
      <div className="pn-msg-welcome__subText">
        This is the very beginning of the {channelName} channel.
      </div>
    </div>
  );
};
