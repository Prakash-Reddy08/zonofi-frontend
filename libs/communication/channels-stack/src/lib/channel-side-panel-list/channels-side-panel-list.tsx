import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
} from '@mui/material';
import {
  dispatch,
  getUserData,
  getWorkspace,
  updateCurrentChannelName,
  updateCurrentChannel,
  useAppSelector,
  useLazyGetChannelsQuery,
  getCurrentChannelId,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import * as React from 'react';
import Icon from 'react-native-easy-icon';

export interface IChannelsSidePanelListProps {
  test?: any;
}

const sampleData = [{}];

export const ChannelsSidePanelList = (props: IChannelsSidePanelListProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [open, setOpen] = React.useState(false);
  const [getChannels, channelListResponse] = useLazyGetChannelsQuery();
  const inviteId = useAppSelector(getUserData).inviteId;
  const workspaceId = useAppSelector(getWorkspace).id;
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

  const channelItem = (channelName, channelId) => (
    <ListItemButton
      onClick={() => {
        dispatch(updateCurrentChannelName(channelName));
        dispatch(updateCurrentChannel(channelId));
      }}
      sx={channelId === currentChannelId ? { background: '#E0F1FF' } : {}}
    >
      <ListItemIcon style={listItemIconStyle}>
        <Icon name="globe" size={20} color="#5995C7" type="feather" />
      </ListItemIcon>
      <ListItemText
        disableTypography={true}
        style={listItemTextStyle}
        primary={channelName}
      />
    </ListItemButton>
  );

  React.useEffect(() => {
    getChannels({ params: { inviteId }, workspaceId });
  }, []);

  React.useEffect(() => {
    console.log(channelListResponse);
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
        {channelListResponse?.data?.map((item) => {
          return channelItem(item.channelName, item.id);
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
      </List>
    </div>
  );
};
