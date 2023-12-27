import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
} from '@mui/material';
import {
  getUserData,
  getWorkspace,
  useAppSelector,
  useLazyGetChannelsQuery,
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
  const [getChannels, channelList] = useLazyGetChannelsQuery();
  const inviteId = useAppSelector(getUserData).inviteId;
  const workspaceId = useAppSelector(getWorkspace).id;
  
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

  React.useEffect(() => {
    getChannels({ params: { inviteId }, workspaceId });
  }, []);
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
          {/* {true ? (
            <Icon name="globe" type="feather" />
          ) : (
            <Icon name="globe" type="feather" />
          )} */}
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
