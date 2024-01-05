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
  useLazyGetFoldersQuery,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import * as React from 'react';
import Icon from 'react-native-easy-icon';
import ChannelDetailsDrawer from '../channel-details-drawer/channel-details-drawer';
import { AppSection } from './app-section';

export interface IChannelsSidePanelListProps {
  openDetailsDrawer: () => void;
}
interface StringBooleanObject {
  [key: string]: boolean;
}

interface ListItemRenderType {
  child: Array<any>;
  isFolder: boolean;
  id: string;
  channelName?: string;
  name?: string;
}

export const ChannelsSidePanelList = (props: IChannelsSidePanelListProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [open, setOpen] = React.useState(false);
  const [getChannels, channelListResponse] = useLazyGetChannelsQuery();
  const [getFolders, foldersListResponse] = useLazyGetFoldersQuery();
  const [collapseOpenState, setCollapseOpenState] =
    React.useState<StringBooleanObject>({});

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

  const channelItem = (listItem: ListItemRenderType, isChildData) => {
    const childExists = listItem?.child?.length > 0;
    const isChannel = !listItem?.isFolder;

    return (
      <>
        <ListItemButton
          onClick={() => {
            isChannel && dispatch(updateCurrentChannel(listItem));
            // isChannel && props.openDetailsDrawer();
            setCollapseOpenState({
              ...collapseOpenState,
              [listItem.id]: !collapseOpenState[listItem.id],
            });
          }}
          // style={isChildData.isChild ? { marginLeft: 16 } : {}}
          sx={
            listItem?.id === currentChannelId ? { background: '#E0F1FF' } : {}
          }
        >
          <ListItemIcon style={listItemIconStyle}>
            {listItem?.isFolder && (
              <Icon
                name="caretdown"
                style={{ marginRight: 8 }}
                size={8}
                color="##BFC0C2"
                type="antdesign"
              />
            )}
            {listItem?.isFolder ? (
              <Icon name="folder" size={20} color="#5995C7" type="ionicon" />
            ) : (
              <Icon name="globe" size={20} color="#5995C7" type="feather" />
            )}
          </ListItemIcon>
          <ListItemText
            disableTypography={true}
            style={listItemTextStyle}
            primary={listItem?.channelName || listItem?.name}
          />
          {/* <ListItemIcon style={listItemIconStyle}>
            <Icon name="globe" size={20} color="#5995C7" type="feather" />
          </ListItemIcon> */}
        </ListItemButton>
        {childExists && (
          <Collapse
            in={collapseOpenState[listItem.id]}
            timeout="auto"
            unmountOnExit
            sx={{ marginLeft: '16px' }}
          >
            {' '}
            {childExists &&
              listItem?.child?.map((lci) => {
                return channelItem(lci, { isChild: true });
              })}{' '}
          </Collapse>
        )}{' '}
      </>
    );
  };

  React.useEffect(() => {
    let payload: ChannelListRequest = { inviteId, workspaceId };
    if (loggedInUser === 'distributor') {
      payload = {
        ...payload,
        principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
      };
    }
    getChannels(payload);
    getFolders(payload);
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

  const folderAndChannelList = () => {
    const allParentFoldersList = foldersListResponse?.data?.filter(
      (item) => !item.parentId
    );
    const allChildrenFolderList = foldersListResponse?.data?.filter(
      (item) => item.parentId
    );
    const finalFolderList = allParentFoldersList?.map((item) => {
      const childItems = allChildrenFolderList.filter(
        (ci) => ci?.parentId === item?.id
      );
      const childChannels =
        channelListResponse?.data?.folders?.find((fd) => fd.id === item.id)
          ?.channels || [];
      console.log(childChannels);
      console.log(childChannels);

      return {
        ...{ ...item, isFolder: true },
        child: [
          ...childItems.map((cii) => {
            let subFolderChannels = [];
            channelListResponse?.data?.folders.map((fi) => {
              fi.subFolders.map((sfi) => {
                if (sfi.id === cii.id) {
                  subFolderChannels = sfi.channels;
                }
              });
            });

            return { ...cii, isFolder: true, child: [...subFolderChannels] };
          }),
          ...childChannels,
        ],
      };
    });

    console.log(
      allParentFoldersList,
      allChildrenFolderList,
      finalFolderList,
      foldersListResponse
    );
    console.log(
      allParentFoldersList,
      allChildrenFolderList,
      finalFolderList,
      foldersListResponse
    );

    const rootChannels = channelListResponse?.data?.rootChannels || [];

    return [...finalFolderList, ...rootChannels];
  };

  return (
    <div
      style={{
        width: '100%',
        height: '80%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'flex-start',
      }}
    >
      <List
        sx={{ width: '100%', height: '100%', overflowY: 'scroll' }}
        component="nav"
        aria-labelledby="nested-list-subheader"
      >
        {folderAndChannelList().map((item) => {
          return channelItem(item, { isChild: false });
        })}
        <AppSection />
      </List>
    </div>
  );
};
