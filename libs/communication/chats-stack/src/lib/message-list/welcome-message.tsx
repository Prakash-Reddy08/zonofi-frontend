import { COMMS_SVGS } from '@zonofi/communication-components';
import React from 'react';
// import { Avatar } from '../avatar';
import {
  updateActionToastData,
  dispatch,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  ChannelTypeEnum,
  MultiToastType,
  actionToastContent,
} from '@zonofi/seller-rtk-store';
import Clipboard from '@react-native-clipboard/clipboard';
import { Emoji } from 'emoji-picker-react';
import { ThemeContext } from '@zonofi/shared';

interface WelcomeMessageProps {
  addCustomerModal?: () => void;
}

export const WelcomeMessage: React.FC<WelcomeMessageProps> = ({
  addCustomerModal,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const channel = useAppSelector(getCurrentChannel);
  const channelId = channel?.id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const hasActions = channel?.type === ChannelTypeEnum.CUSTOMER;

  const actions = [
    {
      icon: <COMMS_SVGS.LinkIcon color={theme.secondary} />,
      text: 'Copy Invite Link',
      onPress: () => {
        const protocol =
          window.location.hostname === 'localhost' ? 'http' : 'https';
        const string = `${protocol}://${window.location.host}/channels/invite?channelId=${channelId}&principalWorkspaceId=${workspaceId}`;
        Clipboard.setString(string);
        const actionToastContentData = actionToastContent({
          actionPerformed: 'copied',
          entity: 'link',
        });
        dispatch(
          updateActionToastData({
            visibility: true,
            title: actionToastContentData.title,
            description: actionToastContentData.description,
            type: MultiToastType.SUCCESS,
          })
        );
      },
    },
  ];

  if (channel?.role === 'ADMIN') {
    actions.unshift({
      icon: <COMMS_SVGS.AddCustomer color={theme.secondary} />,
      text: 'Add Customers',
      onPress: addCustomerModal,
    });
  }

  return (
    <div className="pn-msg-welcome">
      {/* <Avatar
        size="large"
        title={channel?.channelName}
        id={channel?.id}
        emoji={channel?.emojiId}
      /> */}
      <div className="pn-msg-welcome__header comms-font-size-heading-large">
        Welcome to
        <span className="pn-msg-welcome__header__highlight">
          &nbsp;{channel?.channelName}&nbsp;
        </span>
        channel!
      </div>
      <div className="pn-msg-welcome__subText comms-font-size-medium">
        This is the very beginning of the &nbsp;
        <Emoji unified={channel?.emojiId} size={16} />
        &nbsp;
        {channel?.channelName} channel.
        {hasActions && (
          <>
            {' '}
            You can use{' '}
            <span className="pn-msg-welcome__subText__highlight">
              @customername
            </span>{' '}
            to address them.
          </>
        )}
      </div>
      {hasActions && (
        <div className="pn-msg-welcome__actions">
          {actions.map(({ icon, onPress, text }) => (
            <div className="pn-msg-welcome__actions__button" onClick={onPress}>
              <span className="pn-msg-welcome__actions__icon">{icon}</span>
              <span style={{ color: theme.secondary }}>{text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
