import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';

import { ThemeContext, colors } from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import React from 'react';
import Icon from 'react-native-easy-icon';

export const AppSection = () => {
  const { theme } = React.useContext(ThemeContext);
  const [open, setOpen] = React.useState(false);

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

  const appChannelList = [
    {
      name: 'Catalogue & Schemes',
      emojiCode: '1f389',
    },
    {
      name: 'Orders',
      emojiCode: '1f4e6',
    },
    {
      name: 'Returns',
      emojiCode: '1f519',
    },
    {
      name: 'Ledger',
      emojiCode: '1f4d6',
    },
  ];
  return (
    <div>
      <ListItemButton
        onClick={() => {
          setOpen(!open);
        }}
      >
        <ListItemIcon style={listItemIconStyle}>
          <Icon
            name="caretdown"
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
            <ListItemButton sx={{ pl: 4 }}>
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
