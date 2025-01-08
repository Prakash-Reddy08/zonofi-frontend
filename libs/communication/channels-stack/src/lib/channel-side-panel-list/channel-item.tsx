import {
  dispatch,
  getAllChannels,
  getAllFolders,
  getCurrentChannelId,
  getWorkspace,
  updateActionToastData,
  updateCurrentChannel,
  updateUnreadMessageCount,
  useAppSelector,
  useGetLoggedInUserType,
  MultiToastType,
  actionToastContent,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  SelectedChannelType,
  SelectedFolderType,
} from './channels-side-panel-list';
import { colorShadeConfig } from './colorConfig';
import {
  Collapse,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Popover,
} from '@mui/material';
import { Emoji } from 'emoji-picker-react';
import _ from 'lodash';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import PopupItem from './popup-item';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ChannelListItem } from '@zonofi/comms-helpers';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { CreateFolder } from '../channel-route/views/components/create-folder';
import { IFolderOption } from '../channel-route/views/about/components/creatable-folder-select';
import './styles.css';
interface StringBooleanObject {
  [key: string]: boolean;
}

interface PopupItem {
  name: string;
  icon: JSX.Element; // Assuming JSX.Element for the icon, you can adjust it based on your Icon component type
  onClick: (() => void) | null;
  onListItemMoveHover?: () => void;
  onListItemMoveLeave?: () => void;
  sectionEnd?: boolean;
}

export interface ChannelItemProps {
  listItem: ChannelListItem;
  selectedFolderData: SelectedFolderType;
  rightClickPopoverOpen: boolean;
  selectedChannelData: SelectedChannelType;
  setRightClickPopoverOpen: (val: boolean) => void;
  setSelectedFolderData: (val: SelectedFolderType) => void;
  setSelectedChannelData: (val: SelectedChannelType) => void;
  setSelectedFolderIdForCreateChannel: (id: string | undefined) => void;
  addChannelMembersModalOpen: (val: boolean) => void;
  setCreateChannelModalOpen: (val: boolean) => void;
  setCreateSubFolderModalOpen: (val: boolean) => void;
  setRenameFolderModalOpen: (val: boolean) => void;
  setWarningModalOpen: (val: boolean) => void;
  setRenameSubfolderOpen: (val: boolean) => void;
  openDetailsDrawer: () => void;
  setRenameChannelModalOpen: (val: boolean) => void;
  setSelectedMoveFolderId: (val: string) => void;
  setMoveFolderModalOpen: (val: boolean) => void;
  setMoveChannelModalOpen: (val: boolean) => void;
  isWhatsapp?: boolean;
  onWhatsappSync?: () => void;
  selectedFolderId: string | undefined;
  setSelectedFolderId: React.Dispatch<React.SetStateAction<string | undefined>>;
  onCreateFolder: (folderName: string, id: string) => void;
  selectedPopupAction: 'create-folder' | 'create-channel' | undefined;
  setSelectedPopupAction: React.Dispatch<
    React.SetStateAction<'create-folder' | 'create-channel' | undefined>
  >;
  isCreatingFolder: boolean;
  setSelectedFolderOption: React.Dispatch<React.SetStateAction<IFolderOption>>;
  setDisableFolderOption: React.Dispatch<React.SetStateAction<boolean>>;
  level: number;
  setSelectedSectionId: React.Dispatch<
    React.SetStateAction<string | undefined>
  >;
  parentSectionId: string;
  setSectionName: React.Dispatch<React.SetStateAction<string>>;
  parentSectionName: string;
}

export const ChannelItem: React.FC<ChannelItemProps> = (props) => {
  const {
    listItem,
    selectedFolderData,
    rightClickPopoverOpen,
    selectedChannelData,
    setRightClickPopoverOpen,
    setSelectedFolderData,
    setSelectedChannelData,
    setSelectedFolderIdForCreateChannel,
    addChannelMembersModalOpen,
    setCreateChannelModalOpen,
    setCreateSubFolderModalOpen,
    setRenameFolderModalOpen,
    setWarningModalOpen,
    setRenameSubfolderOpen,
    openDetailsDrawer,
    setRenameChannelModalOpen,
    setSelectedMoveFolderId,
    setMoveFolderModalOpen,
    setMoveChannelModalOpen,
    isWhatsapp = false,
    onWhatsappSync,
    selectedFolderId,
    setSelectedFolderId,
    selectedPopupAction,
    setSelectedPopupAction,
    onCreateFolder,
    isCreatingFolder,
    setSelectedFolderOption,
    setDisableFolderOption,
    setSelectedSectionId,
    level,
    parentSectionId,
    setSectionName,
    parentSectionName,
  } = props;
  console.log(listItem, isWhatsapp, 'CHANNELITEM');
  const { theme } = React.useContext(ThemeContext);

  const currentChannelId = useAppSelector(getCurrentChannelId);
  const folderListData = useAppSelector(getAllFolders);
  const workspaceId = useAppSelector(getWorkspace).id;
  const channelListData = useAppSelector(getAllChannels);
  const { getChannelDetails } = useGetChannelDetails({});
  const isUserPermittedToCreateChannel = useGetIsUserPermitted([
    'channel_write',
  ]);
  const loggedInUser = useGetLoggedInUserType();
  const [contextMenuOpenId, setContextMenuOpenId] = React.useState<
    string | null
  >(null);
  const [collapseOpenState, setCollapseOpenState] =
    React.useState<StringBooleanObject>({});
  const [anchor, setAnchor] = React.useState<null | HTMLElement>(null);
  const openAnchor = Boolean(anchor);

  const childExists = (listItem?.child || [])?.length > 0;
  const isChannel = !listItem?.isFolder;
  const isFolderOpen =
    collapseOpenState[listItem.id] === undefined
      ? true
      : collapseOpenState[listItem.id];
  const isParentFolder = listItem.isRoot && listItem.isFolder;
  const padding = React.useMemo(() => {
    return level === 1 || level === 0 ? (isChannel ? 16 : 0) : level * 16;
  }, [level, isChannel]);
  let itemStyle: React.CSSProperties = {
    // paddingRight: '8px',
    // borderRadius: '4px',
    paddingLeft:
      loggedInUser === 'distributor' ? padding + 4 + 'px' : padding + 2 + 'px',
  };

  if (listItem?.id === currentChannelId) {
    itemStyle = {
      ...itemStyle,
      background: '#E0F1FF',
      borderRight: '2px solid #32A7E8',
    };
  }
  if (
    !isChannel &&
    selectedFolderData.id === listItem.id &&
    rightClickPopoverOpen
  ) {
    itemStyle = {
      ...itemStyle,
      background: '#0000000a',
    };
  }
  if (
    isChannel &&
    selectedChannelData.id === listItem.id &&
    rightClickPopoverOpen
  ) {
    itemStyle = {
      ...itemStyle,
      background: '#0000000a',
    };
  }

  let shadeColor = '';

  //if subfolder find its parent colorcode and thereby its variance code
  if (!isChannel && !isParentFolder && listItem?.parentId) {
    const parentId: string = listItem?.parentId || '';
    const parentFolderColorCode = folderListData[parentId]?.colorCode;
    const shadeVariation = listItem?.shadeVariation;
    shadeColor =
      colorShadeConfig[parentFolderColorCode]?.[Number(shadeVariation)] ||
      colorShadeConfig[parentFolderColorCode]?.[0];
  }

  const onChannelPress = (channelId: string) => {
    dispatch(updateCurrentChannel(channelId));
    dispatch(updateUnreadMessageCount({ [channelId]: { count: 0 } }));

    const channel = channelListData[channelId];
    if (!channel?.customers && !channel?.teamMembers) {
      getChannelDetails(channelId);
    }
  };

  const getFolderItems = () => {
    return Object.values(folderListData)
      .filter((folder) => !folder.parentId)
      .map((folder) => {
        const children: {
          label: JSX.Element;
          callback: () => void;
        }[] = [];
        if (
          folder.subFolders &&
          folder?.subFolders?.length > 0 &&
          selectedChannelData.id
        ) {
          folder.subFolders?.forEach((subfolder) => {
            children.push({
              label: (
                <div
                  style={{
                    ...theme.fontConfig.regular,
                    fontSize: 14,
                    color: 'black',
                    textTransform: 'none',
                  }}
                >
                  {' '}
                  <Icon
                    name="folder"
                    style={{ marginRight: 6 }}
                    size={12}
                    color="#5995C7"
                    type="ionicon"
                  />
                  {subfolder.name}{' '}
                </div>
              ),

              callback: () => {
                setSelectedMoveFolderId(subfolder.id);
                selectedFolderData.id !== ''
                  ? setMoveFolderModalOpen(true)
                  : setMoveChannelModalOpen(true);
                setRightClickPopoverOpen(false);
              },
            });
          });
        }

        if (children.length !== 0) {
          children.unshift({
            label: (
              <div
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: 14,
                  color: 'black',
                  textTransform: 'none',
                }}
              >
                {' '}
                <Icon
                  name="slack"
                  size={12}
                  color="#5995C7"
                  type="antdesign"
                  style={{ marginRight: 10 }}
                />
                Move to Root
              </div>
            ),

            callback: () => {
              setSelectedMoveFolderId(folder.id);

              selectedFolderData.id !== ''
                ? setMoveFolderModalOpen(true)
                : setMoveChannelModalOpen(true);
              setRightClickPopoverOpen(false);
            },
          });
        }

        return {
          label: (
            <div
              style={{
                ...theme.fontConfig.regular,
                fontSize: 14,
                color: 'black',
                textTransform: 'none',
              }}
            >
              {' '}
              <Icon
                name="megaphone"
                size={12}
                color="#5995C7"
                type="foundation"
                style={{ marginRight: 10 }}
              />
              {folder.name}{' '}
            </div>
          ),
          rightIcon:
            children.length > 0 ? (
              <Icon
                type="antdesign"
                style={{ marginRight: 6, marginLeft: 10 }}
                size={8}
                color="black"
                name="caretright"
              />
            ) : null,
          callback: () => {
            setSelectedMoveFolderId(folder.id);
            selectedFolderData.id !== ''
              ? setMoveFolderModalOpen(true)
              : setMoveChannelModalOpen(true);

            setRightClickPopoverOpen(false);
          },
          items: children,
        };
      });
  };

  const handleItemClickForAnchor = (event: any) => {
    setAnchor(event.currentTarget);
  };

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
      {(!selectedFolderData.isEmpty
        ? popupItemContentForFolder.filter(
            (item) => item.name !== 'Delete Folder'
          )
        : popupItemContentForFolder
      ).map((item) => (
        <>
          <PopupItem
            name={item.name}
            icon={item.icon}
            onClick={item.onClick}
            onListItemMoveHover={item.onListItemMoveHover}
            onListItemMoveLeave={item.onListItemMoveLeave}
            menuItemsData={menuItemsData}
          />
          {item.sectionEnd && (
            <div
              style={{
                height: 1,
                width: '100%',
                backgroundColor: '#0000000a',
              }}
            />
          )}
        </>
      ))}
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
      {(!selectedFolderData?.isEmpty
        ? popupItemContentForSubFolder.filter(
            (item) => item.name !== 'Delete Folder'
          )
        : level >= 4
        ? popupItemContentForSubFolder.filter(
            (i) => i.name !== 'Create New Sub-folder'
          )
        : popupItemContentForSubFolder
      ).map((item) => (
        <>
          <PopupItem
            name={item.name}
            icon={item.icon}
            onClick={item.onClick}
            onListItemMoveHover={item.onListItemMoveHover}
            onListItemMoveLeave={item.onListItemMoveLeave}
            menuItemsData={menuItemsData}
          />
          {item.sectionEnd && (
            <div
              style={{
                height: 1,
                width: '100%',
                backgroundColor: '#0000000a',
              }}
            />
          )}
        </>
      ))}
    </Popover>
  );

  const PopoverRightClickForChannel = () => (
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
      {popupItemContentForChannel.map((item) => (
        <>
          <PopupItem
            name={item.name}
            icon={item.icon}
            onClick={item.onClick}
            onListItemMoveHover={item.onListItemMoveHover}
            onListItemMoveLeave={item.onListItemMoveLeave}
            menuItemsData={menuItemsData}
          />
          {item.sectionEnd && (
            <div
              style={{
                height: 1,
                width: '100%',
                backgroundColor: '#0000000a',
              }}
            />
          )}
        </>
      ))}
    </Popover>
  );

  const menuItemsData = {
    label: (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          cursor: 'pointer',
        }}
      >
        <div style={{ marginRight: 8, alignItems: 'center', display: 'flex' }}>
          {' '}
          <img
            src={SHARED_SVGS.MoveChannelIcon}
            color="#808285"
            width={'12px'}
            height={'12px'}
            alt="move"
          />
        </div>
        <div
          style={{
            ...theme.fontConfig.regular,
            fontSize: 14,
            color: 'black',
            textTransform: 'none',
          }}
        >
          Move
        </div>
      </div>
    ),
    leftIcon: <img src={SHARED_SVGS.MoveChannelIcon} alt="" />,

    items: [
      {
        label: (
          <div
            style={{
              ...theme.fontConfig.regular,
              fontSize: 14,
              color: 'black',
              textTransform: 'none',
            }}
          >
            {' '}
            <Icon
              name="slack"
              size={12}
              color="#5995C7"
              type="antdesign"
              style={{ marginRight: 10 }}
            />
            Move to Root
          </div>
        ),
        callback: () => {
          setSelectedMoveFolderId('');
          selectedFolderData.id !== ''
            ? setMoveFolderModalOpen(true)
            : setMoveChannelModalOpen(true);
          setRightClickPopoverOpen(false);
        },
        items: [],
      },
      ...getFolderItems(),
    ],
  };

  const popupItemContentForFolder: PopupItem[] = [
    {
      name: 'Create Channel',
      icon: <COMMS_SVGS.Channel />,
      onClick: () => {
        setSelectedSectionId(parentSectionId);
        setSelectedFolderId(listItem.id);
        setSectionName(parentSectionName);
        setSelectedPopupAction('create-channel');
        setSelectedFolderOption({
          value: listItem.id,
          label: listItem.name,
          level,
        });
        setRightClickPopoverOpen(false);
      },
    },
    {
      name: 'Create New Folder',
      icon: <COMMS_SVGS.SubFolder />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        setSelectedFolderId(listItem.id);
        setSelectedPopupAction('create-folder');
      },
    },
    {
      name: 'Edit Folder',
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

  const popupItemContentForSubFolder: PopupItem[] = [
    {
      name: 'Create Channel',
      icon: <COMMS_SVGS.Channel />,
      onClick: () => {
        setSelectedSectionId(parentSectionId);
        setSelectedFolderId(listItem.id);
        setSectionName(parentSectionName);
        setSelectedFolderOption({
          value: listItem.id,
          label: listItem.name,
          level,
        });
        setSelectedPopupAction('create-channel');
        setRightClickPopoverOpen(false);
      },
    },
    {
      name: 'Create Sub-folder',
      icon: <COMMS_SVGS.SubFolder />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        setSelectedFolderId(listItem.id);
        setSelectedPopupAction('create-folder');
      },
      sectionEnd: true,
    },
    {
      name: 'Rename',
      icon: <Icon name="edit-2" size={12} color="#808285" type="feather" />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        setRenameFolderModalOpen(true);
        setRenameSubfolderOpen(true);
      },
    },
    {
      name: 'Move',
      icon: <Icon name="folder" size={12} color="#808285" type="ionicon" />,
      onClick: () => {
        setMoveFolderModalOpen(true);
        setRightClickPopoverOpen(false);
      },
      onListItemMoveHover: () => {},
      onListItemMoveLeave: () => {},
      sectionEnd: true,
    },
    {
      name: 'Delete',
      icon: <Icon name="delete" size={12} color="#808285" type="antdesign" />,
      onClick: () => {
        setRightClickPopoverOpen(false);
        setWarningModalOpen(true);
      },
    },
  ];

  const popupItemContentForChannel: PopupItem[] = [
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
      onClick: () => {
        setRightClickPopoverOpen(false);
        openDetailsDrawer();
      },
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
      onClick: () => {
        const protocol =
          window.location.hostname === 'localhost' ? 'http' : 'https';
        const string = `${protocol}://${window.location.host}/channels/invite?channelId=${selectedChannelData.id}&principalWorkspaceId=${workspaceId}`;
        navigator.clipboard.writeText(string);
        const actionToastContentData = actionToastContent({
          actionPerformed: 'copied',
          entity: 'link',
        });
        dispatch(
          updateActionToastData({
            visibility: true,
            title: actionToastContentData.title,
            description: actionToastContentData.description,
            type: MultiToastType.SUCCESS,
          })
        );
      },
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
      name: 'Move',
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
      onListItemMoveHover: () => {},
      onListItemMoveLeave: () => {},
    },
  ];

  return (
    <div>
      <ListItemButton
        key={listItem.id}
        className="channel-item"
        onClick={() => {
          if (isChannel && isWhatsapp && onWhatsappSync) onWhatsappSync();
          else {
            isChannel && onChannelPress(listItem.id);
            setCollapseOpenState({
              ...collapseOpenState,
              [listItem.id]: !isFolderOpen,
            });
          }
          setSelectedFolderId(undefined);
        }}
        sx={{
          ...itemStyle,
          '&:hover': {
            backgroundColor: '#e0f1ff',
          },
          '&:focus': {
            backgroundColor: '#e0f1ff',
          },
        }}
        onContextMenu={(e) => {
          if (
            isUserPermittedToCreateChannel &&
            ['principal', 'cfa'].includes(loggedInUser)
          ) {
            handleItemClickForAnchor(e);
            setRightClickPopoverOpen(true);
            if (listItem.isFolder) {
              setSelectedFolderData({
                id: listItem.id,
                name: listItem.name,
                colorCode: listItem.colorCode,
                shadeVariation: listItem.shadeVariation,
                parentId: listItem.parentId,
                isEmpty:
                  _.isUndefined(listItem?.child) || _.isEmpty(listItem?.child),
              });
              setSelectedChannelData({
                id: '',
                name: '',
                emojiId: '',
                folderId: undefined,
              });
            } else {
              setSelectedFolderData({ id: '', name: '', isEmpty: false });
              setSelectedChannelData({
                id: listItem.id,
                name: listItem.name,
                emojiId: listItem.iconId || '1f310',
                folderId: listItem.parentId,
              });
            }
            setSelectedFolderIdForCreateChannel(listItem.id);
          }
          e.preventDefault();
        }}
      >
        <ListItemIcon style={listItemIconStyle}>
          {listItem?.isFolder && (
            <img
              src={SHARED_SVGS.CaretIconSmall}
              width={'24px'}
              height={'24px'}
              alt=""
              style={{
                transform: isFolderOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
                transition: 'transform 0.3s',
              }}
            />
          )}
          {!listItem.isFolder &&
            (listItem.parentId === 'whatsapp' ? (
              <img
                src={
                  listItem.id === 'syncWhatsapp'
                    ? SHARED_SVGS.SyncIcon
                    : SHARED_SVGS.WhatsAppIcon
                }
                alt=""
                width={'24px'}
                height={'24px'}
                style={{
                  borderRadius: '50%',
                }}
              />
            ) : (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#F0F0F0',
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                }}
              >
                {listItem.iconId ? (
                  <Emoji unified={listItem.iconId} size={16} />
                ) : (
                  '#'
                )}
              </div>
            ))}
        </ListItemIcon>
        <ListItemText
          disableTypography={true}
          style={
            isParentFolder
              ? {
                  ...listItemTextStyleForParentFolder,
                  ...theme.fontConfig.bold,
                }
              : !isChannel
              ? {
                  ...listItemTextStyleForChildFolder,
                  ...theme.fontConfig.semiBold,
                }
              : {
                  ...listItemTextStyle,
                  ...theme.fontConfig.regular,
                }
          }
          className="comms-font-size-regular"
          primary={
            <>
              {listItem?.name}
              {listItem?.unReadMessagesCount && (
                <div
                  style={{
                    ...theme.fontConfig.semiBold,
                    color: '#FFFFFF',
                    fontSize: 10,
                    backgroundColor: '#DD360C',
                    borderRadius: '2px',
                    paddingLeft: 4,
                    paddingRight: 4,
                    width: 14,
                    height: 14,
                    textAlign: 'center',
                  }}
                >
                  {listItem?.unReadMessagesCount}
                </div>
              )}
            </>
          }
        />
        {true && (
          <ListItemIcon
            sx={{
              opacity: contextMenuOpenId === listItem.id ? 1 : 0,
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              transition: 'opacity 0.3s',
              '.channel-item:hover &': {
                opacity: 1,
              },
            }}
            className="addMembersIcon"
          >
            {currentChannelId === listItem.id &&
              listItem.role === 'ADMIN' &&
              !listItem.isFolder &&
              ['principal', 'cfa'].includes(loggedInUser) && (
                <Icon
                  onPress={() => addChannelMembersModalOpen(false)}
                  name="user-plus"
                  type="feather"
                  size={16}
                  style={{ marginRight: 4 }}
                />
              )}
            {!isWhatsapp &&
              (currentChannelId === listItem.id ||
                (listItem.isFolder && true)) &&
              (listItem.role === 'ADMIN' ||
                (listItem.isFolder && isUserPermittedToCreateChannel)) && (
                <Icon
                  onPress={(e) => {
                    handleItemClickForAnchor(e);
                    setRightClickPopoverOpen(true);
                    setContextMenuOpenId(listItem.id);
                    if (listItem.isFolder) {
                      setSelectedFolderData({
                        id: listItem.id,
                        name: listItem.name,
                        colorCode: listItem.colorCode,
                        shadeVariation: listItem.shadeVariation,
                        parentId: listItem.parentId,
                        isEmpty:
                          _.isUndefined(listItem?.child) ||
                          _.isEmpty(listItem?.child),
                      });
                      setSelectedChannelData({
                        id: '',
                        name: '',
                        emojiId: '',
                        folderId: undefined,
                      });
                    } else {
                      setSelectedFolderData({
                        id: '',
                        name: '',
                        isEmpty: false,
                      });
                      setSelectedChannelData({
                        id: listItem.id,
                        name: listItem.name,
                        emojiId: listItem.iconId || '1f310',
                        folderId: listItem.parentId,
                      });
                    }
                    setSelectedFolderIdForCreateChannel(listItem.id);
                    e.preventDefault();
                  }}
                  name="options-vertical"
                  type="simple-line-icon"
                  size={16}
                />
              )}
          </ListItemIcon>
        )}
      </ListItemButton>
      <Collapse in={isFolderOpen} timeout="auto" unmountOnExit>
        {listItem.id === selectedFolderId &&
          selectedPopupAction === 'create-folder' && (
            <CreateFolder
              onAddFolder={(name) => onCreateFolder(name, listItem.id)}
              onCancel={() => setSelectedFolderId(undefined)}
              isLoading={isCreatingFolder}
            />
          )}
        {childExists &&
          listItem?.child?.map((lci) => {
            return (
              <ChannelItem
                {...props}
                listItem={lci}
                key={lci.id}
                level={level + 1}
                isWhatsapp={lci?.id?.toLowerCase()?.includes('whatsapp')}
              />
            );
          })}
      </Collapse>
      {!isWhatsapp &&
        isParentFolder &&
        listItem.isFolder &&
        selectedFolderData.id === listItem.id &&
        PopoverRightClickForFolder()}
      {!isWhatsapp &&
        !isParentFolder &&
        listItem.isFolder &&
        selectedFolderData.id === listItem.id &&
        PopoverRightClickForSubFolder()}
      {isChannel &&
        selectedChannelData.id === listItem.id &&
        PopoverRightClickForChannel()}
    </div>
  );
};

const listItemTextStyle: React.CSSProperties = {
  marginTop: 4,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',

  color: '#1D1D22',
};

const listItemTextStyleForChildFolder: React.CSSProperties = {
  marginTop: 4,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  color: '#1D1D22',
};

const listItemTextStyleForParentFolder: React.CSSProperties = {
  marginTop: 4,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  color: '#1D1D22',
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
