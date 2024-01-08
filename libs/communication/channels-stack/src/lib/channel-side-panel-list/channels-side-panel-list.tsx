import {
  Collapse,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Skeleton,
  Popover,
  Typography,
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
  getChannelsListData,
  getFoldersListData,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';
import { Emoji } from 'emoji-picker-react';
import * as React from 'react';
import Icon from 'react-native-easy-icon';
import { ChannelDetailsDrawer } from '../channel-details-drawer/channel-details-drawer';
import { AppSection } from './app-section';

import './styles.css';
import { MoveFolderModal } from '../move-folder-modal/move-folder-modal';
export interface IChannelsSidePanelListProps {
  openDetailsDrawer: () => void;
  setSelectedFolderIdForCreateChannel: (val: string) => void;
  setCreateChannelModalOpen: (val: boolean) => void;
  setCreateSubFolderModalOpen: (val: boolean) => void;
}
interface StringBooleanObject {
  [key: string]: boolean;
}

export type selectedFolderType = {
  id: string;
  name: string;
};

interface ListItemRenderType {
  child: Array<any>;
  isFolder: boolean;
  id: string;
  channelName?: string;
  name?: string;
  isParentFolder?: boolean;
}

export const ChannelsSidePanelList = (props: IChannelsSidePanelListProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [rightClickPopoverOpen, setRightClickPopoverOpen] =
    React.useState(false);
  const [moveFolderModalOpen, setMoveFolderModalOpen] = React.useState(false);
  const [getChannels, channelListResponse] = useLazyGetChannelsQuery();
  const [getFolders, foldersListResponse] = useLazyGetFoldersQuery();
  const [appChannelList, setAppChannelList] = React.useState<Channel[]>([]);
  const [collapseOpenState, setCollapseOpenState] =
    React.useState<StringBooleanObject>({});
  const [selectedFolderData, setSelectedFolderData] =
    React.useState<selectedFolderType>({ id: '', name: '' });

  const inviteId = useAppSelector(getUserData).inviteId || '';
  const workspaceId = useAppSelector(getWorkspace).id;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUser = useGetLoggedInUserType();
  const currentChannelId = useAppSelector(getCurrentChannelId);

  const channelListData = useAppSelector(getChannelsListData);
  const folderListData = useAppSelector(getFoldersListData);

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

  const [anchor, setAnchor] = React.useState<null | HTMLElement>(null);

  const handleItemClickForAnchor = (event: React.MouseEvent<HTMLElement>) => {
    setAnchor(anchor ? null : event.currentTarget);
  };
  const openAnchor = Boolean(anchor);

  const createPopupItem = (name, icon, onClick) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        padding: 12,
        cursor: 'pointer',
      }}
      onClick={onClick}
    >
      <div style={{ marginRight: 8 }}> {icon}</div>
      <div
        style={{ ...theme.fontConfig.regular, fontSize: 14, color: 'black' }}
      >
        {' '}
        {name}{' '}
      </div>
    </div>
  );

  const popupItemContentForFolder = [
    {
      name: 'Move',
      icon: <Icon name="folder" size={12} color="#808285" type="ionicon" />,
      onClick: () => {
        setMoveFolderModalOpen(true);
        setRightClickPopoverOpen(false);
      },
    },
    {
      name: 'Create Channel',
      icon: <Icon name="globe" size={12} color="#808285" type="feather" />,
      onClick: () => {
        props.setCreateChannelModalOpen(true);
        setRightClickPopoverOpen(false);
      },
    },
    {
      name: 'Create Folder',
      icon: <Icon name="folder" size={12} color="#808285" type="ionicon" />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        props.setCreateSubFolderModalOpen(true);
      },
    },
  ];

  const popupItemContentForSubFolder = [
    {
      name: 'Move',
      icon: <Icon name="folder" size={12} color="#808285" type="ionicon" />,
      onClick: () => {
        setMoveFolderModalOpen(true);
        setRightClickPopoverOpen(false);
      },
    },
    {
      name: 'Create Channel',
      icon: <Icon name="globe" size={12} color="#808285" type="feather" />,
      onClick: () => {
        props.setCreateChannelModalOpen(true);
        setRightClickPopoverOpen(false);
      },
    },
  ];
  const PopoverRightClickForFolder = (isParentFolder) => (
    <Popover
      open={rightClickPopoverOpen && openAnchor && isParentFolder}
      anchorEl={anchor}
      className="rightClickPopover"
      onClose={() => {
        setRightClickPopoverOpen(false);
      }}
      anchorOrigin={{
        vertical: 'center',
        horizontal: 'center',
      }}
    >
      {popupItemContentForFolder.map((item) =>
        createPopupItem(item.name, item.icon, item.onClick)
      )}
    </Popover>
  );

  const PopoverRightClickForSubFolder = (isParentFolder) => (
    <Popover
      open={rightClickPopoverOpen && openAnchor && !isParentFolder}
      anchorEl={anchor}
      className="rightClickPopover"
      onClose={() => {
        setRightClickPopoverOpen(false);
      }}
      anchorOrigin={{
        vertical: 'center',
        horizontal: 'center',
      }}
    >
      {popupItemContentForSubFolder.map((item) =>
        createPopupItem(item.name, item.icon, item.onClick)
      )}
    </Popover>
  );

  const channelItem = (listItem: ListItemRenderType, isChildData) => {
    const childExists = listItem?.child?.length > 0;
    const isChannel = !listItem?.isFolder;
    const isFolderOpen =
      collapseOpenState[listItem.id] === undefined
        ? true
        : collapseOpenState[listItem.id];
    const isParentFolder = listItem.isFolder && listItem.isParentFolder;

    return (
      <>
        <ListItemButton
          key={listItem.id}
          onClick={(e) => {
            isChannel && dispatch(updateCurrentChannel(listItem));

            setCollapseOpenState({
              ...collapseOpenState,
              [listItem.id]: !isFolderOpen,
            });
          }}
          sx={
            listItem?.id === currentChannelId ? { background: '#E0F1FF' } : {}
          }
          onContextMenu={(e) => {
            listItem.isFolder && handleItemClickForAnchor(e);
            listItem.isFolder && setRightClickPopoverOpen(true);
            setSelectedFolderData({ id: listItem.id, name: listItem.name });
            props.setSelectedFolderIdForCreateChannel(listItem.id);
            e.preventDefault();
          }}
        >
          <ListItemIcon style={listItemIconStyle}>
            {listItem?.isFolder && (
              <Icon
                name={isFolderOpen ? 'caretdown' : 'caretup'}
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
        </ListItemButton>
        {childExists && (
          <Collapse
            in={isFolderOpen}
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
        {isParentFolder &&
          listItem.isFolder &&
          PopoverRightClickForFolder(isParentFolder)}
        {/* {!isParentFolder && PopoverRightClickForSubFolder(isParentFolder)} */}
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
    const appSectionList =
      channelListResponse?.data?.rootChannels?.filter(
        (channel) => channel.type === 'app'
      ) ?? [];

    setAppChannelList(appSectionList);
  }, [channelListResponse]);

  const folderAndChannelList = () => {
    const allParentFoldersList = folderListData?.filter(
      (item) => !item.parentId
    );
    const allChildrenFolderList = folderListData?.filter(
      (item) => item.parentId
    );
    const finalFolderList = allParentFoldersList?.map((item) => {
      const childItems = allChildrenFolderList.filter(
        (ci) => ci?.parentId === item?.id
      );
      const childChannels =
        channelListData?.folders?.find((fd) => fd.id === item.id)?.channels ||
        [];
      console.log(childChannels);
      console.log(childChannels);

      return {
        ...{ ...item, isFolder: true },
        child: [
          ...childItems.map((cii) => {
            let subFolderChannels = [];
            channelListData?.folders.map((fi) => {
              fi.subFolders.map((sfi) => {
                if (sfi.id === cii.id) {
                  subFolderChannels = sfi.channels;
                }
              });
            });

            return {
              ...cii,
              isFolder: true,
              isParentFolder: true,
              child: [...subFolderChannels],
            };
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

    const rootChannels = channelListData?.rootChannels || [];

    return [...finalFolderList, ...rootChannels];
  };
  const items = Array.from({ length: 30 }, (_, index) => `Item ${index + 1}`);

  return (
    <div
      style={{
        width: '100%',
        height: '60%',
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
        {channelListResponse?.isLoading &&
          items.map((item) => {
            return (
              <Skeleton
                sx={{ height: '16px', margin: '12px' }}
                animation="wave"
              />
            );
          })}
        {!channelListResponse?.isLoading &&
          folderAndChannelList().map((item) => {
            return channelItem(item, { isChild: false });
          })}
        <AppSection channnelList={appChannelList} />
      </List>
      <MoveFolderModal
        modalOpen={moveFolderModalOpen}
        setModalOpen={setMoveFolderModalOpen}
        isSubFolder={false}
        selectedFolderData={selectedFolderData}
      />
    </div>
  );
};
