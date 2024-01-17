import React, { useContext } from 'react';
import './chat-header.scss';
import { Avatar } from '../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { ChannelDetailsTabs, ThemeContext } from '@zonofi/shared';
import { Tooltip } from '@mui/material';
import { View } from 'react-native';
import { Text } from 'react-native-paper';
import { white } from 'react-native-paper/lib/typescript/styles/colors';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface ChatHeaderProps {
  openDetailsDrawer: (val: ChannelDetailsTabs) => void;
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({
  openDetailsDrawer,
}) => {
  const channel = useAppSelector(getCurrentChannel);

  const numberOfCompanyUsers = channel?.channelMembers?.teamMembers?.length;
  const numbberOfCustomers = channel?.channelMembers?.customers?.length;
  const isAppChannel = channel?.type === 'app';
  const loggedInUserType = useGetLoggedInUserType();

  return (
    <div className="pn-header">
      <div className="pn-header__left">
        <Avatar
          size="medium"
          title={channel?.channelName}
          id={channel?.id}
          emoji={channel?.emojiId}
        />
        <div>
          <div className="pn-header__left__text">{channel?.channelName}</div>
          {!isAppChannel && loggedInUserType !== 'distributor' && (
            <div className="pn-header__left__about">
              {' '}
              Customers - {numbberOfCustomers}, Company Users -{' '}
              {numberOfCompanyUsers}
            </div>
          )}
        </div>
      </div>
      {!isAppChannel && (
        <div className="pn-header__right">
          <span
            style={{ cursor: 'pointer' }}
            onClick={() => {
              openDetailsDrawer(ChannelDetailsTabs.MEMBERS);
            }}
            className="pn-header__right__button"
          >
            <Tooltip title="Members">
              <COMMS_SVGS.MemberIcon />
            </Tooltip>
          </span>
          <span
            style={{ cursor: 'pointer' }}
            onClick={() => {
              openDetailsDrawer(ChannelDetailsTabs.ABOUT);
            }}
            className="pn-header__right__button"
          >
            <Tooltip title="Info">
              <COMMS_SVGS.InfoIcon />
            </Tooltip>
          </span>
        </div>
      )}
    </div>
  );
};
