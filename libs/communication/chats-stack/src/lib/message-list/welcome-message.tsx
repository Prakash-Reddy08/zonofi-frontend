import { COMMS_SVGS } from '@zonofi/communication-components';
import React from 'react';
import { Avatar } from '../avatar';
import {
  getCurrentChannelName,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface WelcomeMessageProps {
  channel: string;
  addCustomerModal?: () => void;
}

export const WelcomeMessage: React.FC<WelcomeMessageProps> = ({
  channel,
  addCustomerModal,
}) => {
  const channelName = useAppSelector(getCurrentChannelName);
  const actions = [
    {
      icon: <COMMS_SVGS.AddCustomer />,
      text: 'Add Customers',
      onPress: addCustomerModal,
    },
    {
      icon: <COMMS_SVGS.LinkIcon />,
      text: 'Copy Invite Link',
      onPress: () => {},
    },
  ];

  return (
    <div className="pn-msg-welcome">
      <Avatar size="large" id={channel} />
      <div className="pn-msg-welcome__header">
        Welcome to
        <span className="pn-msg-welcome__header__highlight">
          &nbsp;{channelName}&nbsp;
        </span>{' '}
        channel!
      </div>
      <div className="pn-msg-welcome__subText">
        This is the very beginning of the {channelName} channel. You can use{' '}
        <span className="pn-msg-welcome__subText__highlight">
          @customername
        </span>{' '}
        to address them.
      </div>
      <div className="pn-msg-welcome__actions">
        {actions.map(({ icon, onPress, text }) => (
          <div className="pn-msg-welcome__actions__button" onClick={onPress}>
            <span className="pn-msg-welcome__actions__icon">{icon}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
