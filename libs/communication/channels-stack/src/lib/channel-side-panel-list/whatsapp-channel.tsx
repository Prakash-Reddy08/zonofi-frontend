import React from 'react';
import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Skeleton,
} from '@mui/material';
import {
  getUserData,
  useAppSelector,
  useLazyGetChannelsQuery,
  getSelectedPrincipalAccount,
  ChannelListRequest,
  getWorkspaceId,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  SHARED_SVGS,
  Theme,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { AppSection } from './app-section';
import './styles.css';
import { useGetNestedChannelList } from '@zonofi/comms-helpers';
import { ChannelItem } from './channel-item';
import { ChannelListModals } from './channel-list-modals';
import Icon from 'react-native-easy-icon';
import { COMMS_SVGS } from '@zonofi/communication-components';

export const WhatsAppChannel: React.FC<any> = ({ onSyncWhatsAppGroups }) => {
  const { theme } = React.useContext(ThemeContext);

  const [open, setOpen] = React.useState(true);

  const listItemIconStyle: React.CSSProperties = {
    width: 'auto',
    marginRight: 8,
    minWidth: 0,
    height: 24,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  };

  return (
    <Collapse
      in={true}
      timeout="auto"
      unmountOnExit
      style={{
        width: '100%',
      }}
    >
      <ListItemButton onClick={() => setOpen(!open)}>
        <ListItemIcon style={{ ...listItemIconStyle }}>
          <Icon
            name={open ? 'caretdown' : 'caretright'}
            style={{ marginRight: 8 }}
            size={8}
            color={colors.grey.color}
            type="antdesign"
          />
          <img src={SHARED_SVGS.WhatsAppIcon} width={20} height={20} />
        </ListItemIcon>
        <div
          style={{ ...theme.fontConfig.bold }}
          className="comms-font-size-regular"
        >
          WhatsApp
        </div>
      </ListItemButton>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          <ListItemButton
            sx={{
              pl: 4,
            }}
            onClick={onSyncWhatsAppGroups}
          >
            <ListItemIcon style={{ ...listItemIconStyle }}>
              <COMMS_SVGS.AddButton
                className={`options-icon`}
                style={{ cursor: 'pointer', color: theme.secondary }}
                width={20}
                height={20}
              />
            </ListItemIcon>
            <ListItemText
              disableTypography={true}
              style={{
                ...theme.fontConfig.regular,
                display: 'flex',
                alignItems: 'center',
              }}
              primary={'Sync Your Groups'}
              className="comms-font-size-regular"
            />
          </ListItemButton>
        </List>
      </Collapse>
    </Collapse>
  );
};
