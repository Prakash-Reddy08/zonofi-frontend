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
import _, { chain } from 'lodash';
import React from 'react';
import Icon from 'react-native-easy-icon';

export const AppSection: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannelId: string = useAppSelector(getCurrentChannelId);
  const appChannels = Object.values(useAppSelector(getAllAppChannels));
  const [open, setOpen] = React.useState(true);
  const getAppChannelItem = (channel: ChannelDetails) => {
    const { appId, id } = channel;
    switch (appId) {
      case 'CLMAPP01':
        return {
          id,
          name: 'Returns',
          emojiCode: '1f519',
        };
      case 'LERAPP01':
        return {
          id,
          name: 'Ledger',
          emojiCode: '1f4d6',
        };
      case 'ORDAPP01':
        return {
          id,
          name: 'Orders',
          emojiCode: '1f4e6',
        };
      case 'PRODUCTAPP':
        return {
          id,
          name: 'Catalogue & Schemes',
          emojiCode: '1f389',
        };
      case 'SCHEMEAPP':
        return {
          id,
          name: 'Catalogue & Schemes',
          emojiCode: '1f389',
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

  const appChannelList = appChannels.map((channel) =>
    getAppChannelItem(channel)
  ).filter(ch => !_.isNull(chain));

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
          {appChannelList
            .map((channel) => (
              <ListItemButton
                sx={{
                  pl: 4,
                  ...(channel?.id === currentChannelId
                    ? { background: '#E0F1FF' }
                    : {}),
                }}
                onClick={(e) => {
                  dispatch(updateCurrentChannel(channel?.id || ''));
                }}
              >
                <ListItemIcon style={listItemIconStyle}>
                  <Emoji size={16} unified={channel?.emojiCode || ''} />
                </ListItemIcon>
                <ListItemText
                  disableTypography={true}
                  style={listItemTextStyle}
                  primary={channel?.name}
                />
              </ListItemButton>
            ))}
        </List>
      </Collapse>
    </div>
  );
};
