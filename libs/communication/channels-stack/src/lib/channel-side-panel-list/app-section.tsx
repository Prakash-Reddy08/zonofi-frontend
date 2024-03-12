import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  ChannelDetails,
  dispatch,
  getCurrentChannelId,
  updateCurrentChannel,
  useAppSelector,
  getAllAppChannels,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import _ from 'lodash';
import React from 'react';
import Icon from 'react-native-easy-icon';

export const AppSection: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannelId: string = useAppSelector(getCurrentChannelId);
  const appChannels = Object.values(useAppSelector(getAllAppChannels));
  const [open, setOpen] = React.useState(true);
  const getAppChannelItem = (channel: ChannelDetails) => {
    const { appId, id, emojiId } = channel;
    switch (appId) {
      case 'CLMAPP01':
        return {
          id,
          name: 'Returns',
          emojiId,
        };
      case 'LERAPP01':
        return {
          id,
          name: 'Ledger',
          emojiId,
        };
      case 'ORDAPP01':
        return {
          id,
          name: 'Orders',
          emojiId,
        };
      case 'PRODUCTAPP':
        return {
          id,
          name: 'Catalogue & Schemes',
          emojiId,
        };
      case 'SCHEMEAPP':
        return {
          id,
          name: 'Catalogue & Schemes',
          emojiId,
        };
      default:
        return null;
    }
  };
  const listItemTextStyle: React.CSSProperties = {
    marginTop: 4,
    display: 'flex',
    alignItems: 'center',
    ...theme.fontConfig.regular,
    color: '#808285',
  };

  const listItemIconStyle: React.CSSProperties = {
    width: 'auto',
    marginRight: 8,
    minWidth: 0,
    height: 24,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  };

  const appHeaderTextStyle: React.CSSProperties = {
    ...theme.fontConfig.bold,
    color: colors.raisinBlack.secondary,
  };

  const appChannelList = appChannels
    .map((channel) => getAppChannelItem(channel))
    .filter((ch) => !_.isNull(ch));

  return (
    <div style={{ width: '100%' }}>
      <ListItemButton
        onClick={() => {
          setOpen(!open);
        }}
      >
        <ListItemIcon style={{ ...listItemIconStyle, marginRight: 0 }}>
          <Icon
            name={open ? 'caretdown' : 'caretright'}
            style={{ marginRight: 8 }}
            size={8}
            color={colors.grey.color}
            type="antdesign"
          />
        </ListItemIcon>
        <div style={appHeaderTextStyle} className="comms-font-size-regular">
          APP CHANNELS
        </div>
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {appChannelList.map((channel) => (
            <ListItemButton
              key={channel?.id}
              sx={{
                pl: 4,
                ...(channel?.id === currentChannelId
                  ? { background: '#E0F1FF' }
                  : {}),
              }}
              onClick={() => {
                dispatch(updateCurrentChannel(channel?.id || ''));
              }}
            >
              <ListItemIcon style={listItemIconStyle}>
                <Emoji size={16} unified={channel?.emojiId || ''} />
              </ListItemIcon>
              <ListItemText
                disableTypography={true}
                style={listItemTextStyle}
                primary={channel?.name}
                className="comms-font-size-regular"
              />
            </ListItemButton>
          ))}
        </List>
      </Collapse>
    </div>
  );
};
