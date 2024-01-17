import { COMMS_SVGS } from '@zonofi/communication-components';
import React from 'react';
import { Avatar } from '../avatar';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

interface WelcomeMessageProps {
  addCustomerModal?: () => void;
}

export const WelcomeMessage: React.FC<WelcomeMessageProps> = ({
  addCustomerModal,
}) => {
  const channel = useAppSelector(getCurrentChannel);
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
      <Avatar
        size="large"
        title={channel?.channelName}
        id={channel?.id}
        emoji={channel.emojiId}
      />
      <div className="pn-msg-welcome__header">
        Welcome to
        <span className="pn-msg-welcome__header__highlight">
          &nbsp;{channel?.channelName}&nbsp;
        </span>{' '}
        channel!
      </div>
      <div className="pn-msg-welcome__subText">
        This is the very beginning of the {channel?.channelName} channel. You
        can use{' '}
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
