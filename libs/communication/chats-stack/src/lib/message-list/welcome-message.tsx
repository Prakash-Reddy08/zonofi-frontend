import { COMMS_SVGS } from '@zonofi/communication-components';
import React from 'react';
import { Avatar } from '../avatar';

interface WelcomeMessageProps {
  channel: string;
  type: 'channel' | 'folder';
  addCustomerModal?: () => void;
}

export const WelcomeMessage: React.FC<WelcomeMessageProps> = ({
  channel,
  type,
  addCustomerModal,
}) => {
  const actions = {
    folder: [
      {
        icon: <COMMS_SVGS.PlusIcon />,
        text: 'Add Sub-folder',
        onPress: () => {},
      },
      {
        icon: <COMMS_SVGS.PlusIcon />,
        text: 'Add Channel',
        onPress: () => {},
      },
    ],
    channel: [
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
    ],
  };

  return (
    <div className="pn-msg-welcome">
      <Avatar size="large" id={channel} />
      <div className="pn-msg-welcome__header">
        Welcome to
        <span className="pn-msg-welcome__header__highlight">
          &nbsp;{channel}&nbsp;
        </span>{' '}
        channel!
      </div>
      <div className="pn-msg-welcome__subText">
        This is the very beginning of the {channel} channel. You can use{' '}
        <span className="pn-msg-welcome__subText__highlight">@custmername</span>{' '}
        to address them.
      </div>
      <div className="pn-msg-welcome__actions">
        {actions[type].map(({ icon, onPress, text }) => (
          <div className="pn-msg-welcome__actions__button" onClick={onPress}>
            <span className="pn-msg-welcome__actions__icon">{icon}</span>
            <span>{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
