import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Skeleton,
  Popover,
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
  useDeleteFolderV2Mutation,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import * as React from 'react';
import Icon from 'react-native-easy-icon';
import { AppSection } from './app-section';
import './styles.css';
import { MoveFolderModal } from '../move-folder-modal/move-folder-modal';
import {
  MoveChannelModal,
  selectedChannelType,
} from '../move-channel-modal/move-channel-modal';
import WarningModal from '../warning-modal/warning-modal';
import { updateHistoryUnreadMessageCounts } from '@zonofi/communication-components';
import { usePubNub } from 'pubnub-react';
import { Emoji } from 'emoji-picker-react';
import { CreateFolderModal } from '../create-folder-modal/create-folder-modal';
import CreateChannelModal from '../create-channel-modal/create-channel-modal';

export interface IChannelsSidePanelListProps {
  openDetailsDrawer: () => void;
  setSelectedFolderIdForCreateChannel: (val: string) => void;
  setCreateChannelModalOpen: (val: boolean) => void;
  setCreateSubFolderModalOpen: (val: boolean) => void;
  addChannelMembersModalOpen: (isCreate: boolean) => void;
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
  emojiId: string;
}

export const ChannelsSidePanelList = (props: IChannelsSidePanelListProps) => {
  const pubNub = usePubNub();
  const { theme } = React.useContext(ThemeContext);
  const [rightClickPopoverOpen, setRightClickPopoverOpen] =
    React.useState(false);
  const [moveFolderModalOpen, setMoveFolderModalOpen] = React.useState(false);
  const [moveChannelModalOpen, setMoveChannelModalOpen] = React.useState(false);
  const [warningModalOpen, setWarningModalOpen] = React.useState(false);
  const [renameFolderModalOpen, setRenameFolderModalOpen] =
    React.useState(false);
  const [renameChannelModalOpen, setRenameChannelModalOpen] =
    React.useState(false);

  const [getChannels, channelListResponse] = useLazyGetChannelsQuery();
  const [getFolders, foldersListResponse] = useLazyGetFoldersQuery();
  const [appChannelList, setAppChannelList] = React.useState<Channel[]>([]);
  const [collapseOpenState, setCollapseOpenState] =
    React.useState<StringBooleanObject>({});
  const [selectedFolderData, setSelectedFolderData] =
    React.useState<selectedFolderType>({ id: '', name: '' });
  const [selectedChannelData, setSelectedChannelData] =
    React.useState<selectedChannelType>({ id: '', name: '', emojiId: '' });
  const inviteId = useAppSelector(getUserData).inviteId || '';
  const workspaceId = useAppSelector(getWorkspace).id;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const loggedInUser = useGetLoggedInUserType();
  const currentChannelId = useAppSelector(getCurrentChannelId);
  const user = useAppSelector(getUserData);
  const channelListData = useAppSelector(getChannelsListData);
  const folderListData = useAppSelector(getFoldersListData);
  const [deleteFolder, deleteFolderResponse] = useDeleteFolderV2Mutation();
  React.useEffect(() => {
    updateHistoryUnreadMessageCounts(pubNub, user.id);
  }, []);

  const listItemTextStyle: React.CSSProperties = {
    marginTop: 4,
    display: 'flex',
    alignItems: 'center',
    ...theme.fontConfig.regular,
    color: '#1D1D22',
    fontSize: 14,
  };

  const listItemTextStyleForChildFolder: React.CSSProperties = {
    marginTop: 4,
    display: 'flex',
    alignItems: 'center',
    ...theme.fontConfig.semiBold,
    color: '#1D1D22',
    fontSize: 14,
  };

  const listItemTextStyleForParentFolder: React.CSSProperties = {
    marginTop: 4,
    display: 'flex',
    alignItems: 'center',
    ...theme.fontConfig.bold,
    color: '#1D1D22',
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
    setAnchor(event.currentTarget);
  };
  const openAnchor = Boolean(anchor);

  React.useEffect(() => {
    if (deleteFolderResponse.isSuccess) {
      dispatch(updateCurrentChannel(null));
      setWarningModalOpen(false);
      // props.onClose();
    }
  }, [deleteFolderResponse]);

  const createPopupItem = (name, icon, onClick) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        padding: 12,
        cursor: 'pointer',
      }}
      onClick={onClick}
      className="rightClickPopupItem"
    >
      <div style={{ marginRight: 8, alignItems: 'center', display: 'flex' }}>
        {' '}
        {icon}
      </div>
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
    {
      name: 'Rename Folder',
      icon: <Icon name="edit-2" size={12} color="#808285" type="feather" />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        setRenameFolderModalOpen(true);
      },
    },
    {
      name: 'Delete Folder',
      icon: <Icon name="delete" size={12} color="#808285" type="antdesign" />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        setWarningModalOpen(true);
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
    {
      name: 'Rename Folder',
      icon: <Icon name="edit-2" size={12} color="#808285" type="feather" />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        setRenameFolderModalOpen(true);
      },
    },
    {
      name: 'Delete Folder',
      icon: <Icon name="delete" size={12} color="#808285" type="antdesign" />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        setWarningModalOpen(true);
      },
    },
  ];

  const popupItemContentForChannel = [
    {
      name: 'View Details',
      icon: (
        <img
          src={SHARED_SVGS.ViewDetailsIcon}
          color="#808285"
          width={'12px'}
          height={'12px'}
          alt="move"
        />
      ),
      onClick: null,
    },
    {
      name: 'Copy Invite Link',
      icon: (
        <img
          src={SHARED_SVGS.InviteLinkIcon}
          color="#808285"
          width={'12px'}
          height={'12px'}
          alt="move"
        />
      ),
      onClick: () => {},
    },
    {
      name: 'Rename Channel',
      icon: <Icon name="edit-2" size={12} color="#808285" type="feather" />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        setRenameChannelModalOpen(true);
      },
    },
    {
      name: 'Move Channel',
      icon: (
        <img
          src={SHARED_SVGS.MoveChannelIcon}
          color="#808285"
          width={'12px'}
          height={'12px'}
          alt="move"
        />
      ),
      onClick: () => {
        setMoveChannelModalOpen(true);
        setRightClickPopoverOpen(false);
      },
    },
  ];
  const PopoverRightClickForFolder = () => (
    <Popover
      open={rightClickPopoverOpen && openAnchor}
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

  const PopoverRightClickForSubFolder = () => (
    <Popover
      open={rightClickPopoverOpen && openAnchor}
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

  const PopoverRightClickForChannel = (listItem: any) => (
    <Popover
      open={rightClickPopoverOpen && openAnchor}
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
      {popupItemContentForChannel.map((item) =>
        createPopupItem(
          item.name,
          item.icon,
          item.onClick
            ? item.onClick
            : () => {
                dispatch(updateCurrentChannel(listItem));
                props.openDetailsDrawer();
                setRightClickPopoverOpen(false);
              }
        )
      )}
    </Popover>
  );

  const channelItem = (listItem: ListItemRenderType) => {
    const childExists = listItem?.child?.length > 0;
    const isChannel = !listItem?.isFolder;
    const isFolderOpen =
      collapseOpenState[listItem.id] === undefined
        ? true
        : collapseOpenState[listItem.id];
    const isParentFolder = listItem.isParentFolder;

    let itemStyle = {};
    if (listItem?.id === currentChannelId) {
      itemStyle = { background: '#E0F1FF' };
    }
    if (
      !isChannel &&
      selectedFolderData.id === listItem.id &&
      rightClickPopoverOpen
    ) {
      itemStyle = { background: '#0000000a' };
    }
    if (
      isChannel &&
      selectedChannelData.id === listItem.id &&
      rightClickPopoverOpen
    ) {
      itemStyle = { background: '#0000000a' };
    }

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
          sx={itemStyle}
          onContextMenu={(e) => {
            handleItemClickForAnchor(e);
            setRightClickPopoverOpen(true);
            listItem.name &&
              setSelectedFolderData({
                id: listItem.id,
                name: listItem.name,
              });
            !isChannel &&
              setSelectedChannelData({ id: '', name: '', emojiId: '' });
            isChannel && setSelectedFolderData({ id: '', name: '' });
            listItem.channelName &&
              setSelectedChannelData({
                id: listItem.id,
                name: listItem.channelName,
                emojiId: listItem.emojiId,
              });
            props.setSelectedFolderIdForCreateChannel(listItem.id);
            console.log(
              isChannel,
              isParentFolder,
              listItem,
              selectedChannelData,
              selectedFolderData,
              'THis is a test'
            );
            console.log(
              isChannel,
              isParentFolder,
              listItem,
              selectedChannelData,
              selectedFolderData,
              'THis is a test'
            );

            e.preventDefault();
          }}
        >
          <ListItemIcon style={listItemIconStyle}>
            {listItem?.isFolder && (
              <Icon
                name={isFolderOpen ? 'caretdown' : 'caretup'}
                style={{ marginRight: 8 }}
                size={8}
                color="#BFC0C2"
                type="antdesign"
              />
            )}
            {listItem?.isFolder ? (
              <Icon name="folder" size={20} color="#5995C7" type="ionicon" />
            ) : (
              <Emoji
                unified={listItem.emojiId ? listItem.emojiId : 'U+1F310'}
                size={16}
              />

              // <Icon name="globe" size={20} color="#5995C7" type="feather" />
            )}
          </ListItemIcon>
          <ListItemText
            disableTypography={true}
            style={
              isParentFolder
                ? listItemTextStyleForParentFolder
                : !isChannel
                ? listItemTextStyleForChildFolder
                : listItemTextStyle
            }
            primary={listItem?.channelName || listItem?.name}
          />
          {isChannel && currentChannelId === listItem.id && (
            <ListItemIcon
              sx={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-end',
              }}
              className="addMembersIcon"
              onClick={() => props.addChannelMembersModalOpen(false)}
            >
              <Icon name="user-plus" type="feather" size={16} />
            </ListItemIcon>
          )}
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
                return channelItem(lci);
              })}{' '}
          </Collapse>
        )}{' '}
        {isParentFolder &&
          listItem.isFolder &&
          selectedFolderData.id === listItem.id &&
          PopoverRightClickForFolder()}
        {!isParentFolder &&
          listItem.isFolder &&
          selectedFolderData.id === listItem.id &&
          PopoverRightClickForSubFolder()}
        {isChannel &&
          selectedChannelData.id === listItem.id &&
          PopoverRightClickForChannel(listItem)}
      </>
    );
  };

  React.useEffect(() => {
    let payload: ChannelListRequest = { inviteId, workspaceId };
    if (loggedInUser === 'distributor') {
      payload = {
        ...payload,
        principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
        inviteId: selectedPrincipal?.inviteId,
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
        ...{ ...item, isParentFolder: true, isFolder: true },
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
              child: [...subFolderChannels],
            };
          }),
          ...childChannels,
        ],
      };
    });

    const rootChannels = channelListData?.rootChannels || [];

    return [...finalFolderList, ...rootChannels];
  };
  const items = Array.from({ length: 30 }, (_, index) => `Item ${index + 1}`);

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        overflowY: 'auto',
      }}
    >
      <List
        sx={{
          ...globalStyles.width100,
          ...globalStyles.height100,
          overflowY: 'scroll',
        }}
        component="nav"
        aria-labelledby="nested-list-subheader"
      >
        {channelListResponse?.isLoading &&
          items.map((item) => {
            return (
              <Skeleton
                sx={{ height: '16px', ...globalStyles.m12 }}
                animation="wave"
              />
            );
          })}
        {!channelListResponse?.isLoading &&
          folderAndChannelList()
            .filter((item) => item.type !== 'app')
            .map((item) => {
              return channelItem(item);
            })}
        <AppSection channnelList={appChannelList} />
      </List>
      <MoveFolderModal
        modalOpen={moveFolderModalOpen}
        setModalOpen={setMoveFolderModalOpen}
        isSubFolder={false}
        selectedFolderData={selectedFolderData}
      />
      <MoveChannelModal
        modalOpen={moveChannelModalOpen}
        setModalOpen={setMoveChannelModalOpen}
        selectedFolderIdForCreateChannel={''}
        selectedChannelData={selectedChannelData}
      />
      {renameFolderModalOpen && (
        <CreateFolderModal
          createModalOpen={renameFolderModalOpen}
          setCreateModalOpen={setRenameFolderModalOpen}
          isRenameFolder={true}
          folderData={{
            name: selectedFolderData.name,
            id: selectedFolderData.id,
          }}
        />
      )}
      {renameChannelModalOpen && (
        <CreateChannelModal
          createModalOpen={renameChannelModalOpen}
          setCreateModalOpen={setRenameChannelModalOpen}
          isRenameModal={true}
          channelData={selectedChannelData}
        />
      )}
      <WarningModal
        open={warningModalOpen}
        onClose={() => {
          setWarningModalOpen(false);
        }}
        heading="Delete Folder"
        content={
          'Are you sure, you want to deletefolder? This action cannot be undone.'
        }
        cancelButton={{
          text: 'Cancel',
          onPress: () => {
            setWarningModalOpen(false);
          },
        }}
        primaryButton={{
          text: 'Delete Folder',
          onPress: () => {
            deleteFolder({
              workspaceId,
              folderId: selectedFolderData.id,
              inviteId,
            });
          },
          backgroundColor: '#C93532',
        }}
      />
    </div>
  );
};
