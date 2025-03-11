import React from 'react';
import { Collapse } from '@mui/material';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
// import './styles.css';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { getAllWaChannels, useAppSelector } from '@zonofi/seller-rtk-store';
import { ChannelItem, ChannelItemProps } from './channel-item';
import { ChannelListItem } from '@zonofi/comms-helpers';

interface WhatsAppChannelProps extends ChannelItemProps {
  onSyncWhatsAppGroups: () => void;
}

export const WhatsAppChannel: React.FC<WhatsAppChannelProps> = (props) => {
  const { onSyncWhatsAppGroups } = props;
  const { theme } = React.useContext(ThemeContext);
  const whatsAppChannels = Object.values(useAppSelector(getAllWaChannels));

  const syncGroups: ChannelListItem = {
    isFolder: false,
    id: 'syncWhatsapp',
    name: 'Sync Your Groups',
    isRoot: false,
    parentId: 'whatsapp',
    icon: (
      <COMMS_SVGS.AddButton
        className={`options-icon`}
        style={{ cursor: 'pointer', color: theme.secondary }}
        width={20}
        height={20}
      />
    ),
  };

  const waChannels: ChannelListItem[] = whatsAppChannels.map(
    ({ id, channelName }) => ({
      id,
      name: channelName,
      isFolder: false,
      isRoot: false,
      parentId: 'whatsapp',
    })
  );

  const waFolder: ChannelListItem = {
    isFolder: true,
    id: 'whatsapp',
    name: 'WhatsApp',
    isRoot: true,
    icon: <img src={SHARED_SVGS.WhatsAppIcon} width={20} height={20} alt="" />,
    child: [...waChannels, syncGroups],
  };

  return (
    <ChannelItem
      {...props}
      listItem={waFolder}
      key={waFolder.id}
      onWhatsappSync={onSyncWhatsAppGroups}
      isWhatsapp={true}
    />
  );
};
