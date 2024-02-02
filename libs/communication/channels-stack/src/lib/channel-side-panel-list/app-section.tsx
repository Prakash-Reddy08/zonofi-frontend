import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Channel,
  dispatch,
  getCurrentChannelId,
  updateCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

import { ThemeContext, colors } from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import React from 'react';
import Icon from 'react-native-easy-icon';

interface AppSectionProps {
  channnelList: Channel[];
}
export const AppSection: React.FC<AppSectionProps> = ({ channnelList }) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannelId: string = useAppSelector(getCurrentChannelId);
  const [open, setOpen] = React.useState(false);
  const getAppChannelItem = (channel: Channel) => {
    switch (channel.appId) {
      case 'CLMAPP01':
        return {
          name: 'Returns',
          emojiCode: '1f519',
          item: channel,
        };
      case 'LERAPP01':
        return {
          name: 'Ledger',
          emojiCode: '1f4d6',
          item: channel,
        };
      case 'ORDAPP01':
        return {
          name: 'Orders',
          emojiCode: '1f4e6',
          item: channel,
        };
      case 'PRODUCTAPP':
        return {
          name: 'Catalogue & Schemes',
          emojiCode: '1f389',
          item: channel,
        };
      case 'SCHEMEAPP':
        return {
          name: 'Catalogue & Schemes',
          emojiCode: '1f389',
          item: channel,
        };
      default:
        return {
          name: 'Custom',
          emojiCode: '',
          item: channel,
        };
    }
  };
  const listItemTextStyle: React.CSSProperties = {
    marginTop: 4,
    display: 'flex',
    alignItems: 'center',
    ...theme.fontConfig.regular,
    color: '#808285',
    fontSize: 14,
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
    fontSize: 14,
    color: colors.raisinBlack.secondary,
    padding: 8,
  };

  const appChannelList = channnelList.map((channel) =>
    getAppChannelItem(channel)
  );

  return (
    <div>
      <ListItemButton
        onClick={() => {
          setOpen(!open);
        }}
      >
        <ListItemIcon style={listItemIconStyle}>
          <Icon
            name={open ? 'caretdown' : 'caretright'}
            style={{ marginRight: 8 }}
            size={8}
            color={colors.grey.color}
            type="antdesign"
          />
        </ListItemIcon>
        <div style={appHeaderTextStyle}> APPS </div>
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {appChannelList.map((channel) => (
            <ListItemButton
              sx={{
                pl: 4,
                ...(channel?.item?.id === currentChannelId
                  ? { background: '#E0F1FF' }
                  : {}),
              }}
              onClick={(e) => {
                dispatch(updateCurrentChannel(channel.item.id));
              }}
            >
              <ListItemIcon style={listItemIconStyle}>
                <Emoji size={16} unified={channel.emojiCode} />
              </ListItemIcon>
              <ListItemText
                disableTypography={true}
                style={listItemTextStyle}
                primary={channel.name}
              />
            </ListItemButton>
          ))}
        </List>
      </Collapse>
    </div>
  );
};
