import {
  Collapse,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  dispatch,
  getUserData,
  getWorkspace,
  updateCurrentChannel,
  useAppSelector,
  useLazyGetChannelsQuery,
  getCurrentChannelId,
  getSelectedPrincipalAccount,
  Channel,
  ChannelListRequest,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import * as React from 'react';
import Icon from 'react-native-easy-icon';
import ChannelDetailsDrawer from '../channel-details-drawer/channel-details-drawer';
import { AppSection } from './app-section';

export interface IChannelsSidePanelListProps {}

export const ChannelsSidePanelList = (props: IChannelsSidePanelListProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [open, setOpen] = React.useState(false);
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(true);
  const [getChannels, channelListResponse] = useLazyGetChannelsQuery();
  const inviteId = useAppSelector(getUserData).inviteId || '';
  const workspaceId = useAppSelector(getWorkspace).id;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUser = useGetLoggedInUserType();
  const currentChannelId = useAppSelector(getCurrentChannelId);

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

  const channelItem = (channel: Channel) => (
    <ListItemButton
      onClick={() => {
        dispatch(updateCurrentChannel(channel));
      }}
      sx={channel.id === currentChannelId ? { background: '#E0F1FF' } : {}}
    >
      <ListItemIcon style={listItemIconStyle}>
        <Icon name="globe" size={20} color="#5995C7" type="feather" />
      </ListItemIcon>
      <ListItemText
        disableTypography={true}
        style={listItemTextStyle}
        primary={channel.channelName}
      />
    </ListItemButton>
  );

  React.useEffect(() => {
    let payload: ChannelListRequest = { inviteId, workspaceId };
    if (loggedInUser === 'distributor') {
      payload = {
        ...payload,
        principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      };
    }
    getChannels(payload);
  }, [selectedPrincipal]);

  React.useEffect(() => {
    if (
      channelListResponse?.isSuccess &&
      channelListResponse?.data?.rootChannels?.length
    )
      dispatch(
        updateCurrentChannel(channelListResponse?.data?.rootChannels[0])
      );
  }, [channelListResponse]);

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
      }}
    >
      <List
        sx={{ width: '100%' }}
        component="nav"
        aria-labelledby="nested-list-subheader"
      >
        {channelListResponse?.data?.rootChannels?.map((item) => {
          return channelItem(item);
        })}
        <ListItemButton>
          <ListItemIcon style={listItemIconStyle}>
            <Icon name="globe" size={20} color="#5995C7" type="feather" />
          </ListItemIcon>
          <ListItemText
            disableTypography={true}
            style={listItemTextStyle}
            primary="Andhra Pradesh"
          />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon style={listItemIconStyle}>
            <Icon name="globe" size={20} color="#5995C7" type="feather" />
          </ListItemIcon>
          <ListItemText
            disableTypography={true}
            style={listItemTextStyle}
            primary="Telanagana"
          />
        </ListItemButton>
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
              color="##BFC0C2"
              type="antdesign"
            />
            <Icon name="folder" size={20} color="#5995C7" type="ionicon" />
          </ListItemIcon>
          <ListItemText
            disableTypography={true}
            style={listItemTextStyle}
            primary="Divisions"
          />
        </ListItemButton>
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon style={listItemIconStyle}>
                <Emoji size={16} unified="1f449" />
              </ListItemIcon>
              <ListItemText
                disableTypography={true}
                style={listItemTextStyle}
                primary="Skin Care"
              />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon style={listItemIconStyle}>
                <Emoji size={16} unified="1f48a" />
              </ListItemIcon>
              <ListItemText
                disableTypography={true}
                style={listItemTextStyle}
                primary="Mom & baby"
              />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon style={listItemIconStyle}>
                <Emoji size={16} unified="1f48a" />
              </ListItemIcon>
              <ListItemText
                disableTypography={true}
                style={listItemTextStyle}
                primary="Healthcare"
              />
            </ListItemButton>
          </List>
        </Collapse>
        <AppSection />
      </List>
      <ChannelDetailsDrawer
        open={detailsDrawerState}
        onClose={() => setDetailsDrawerState(false)}
      />
    </div>
  );
};
