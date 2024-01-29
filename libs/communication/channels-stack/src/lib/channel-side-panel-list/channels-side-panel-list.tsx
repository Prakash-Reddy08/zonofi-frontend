import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Skeleton,
  Popover,
} from '@mui/material';
import { NestedDropdown } from 'mui-nested-menu';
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
  useDeleteFolderV2Mutation,
  getAllChannels,
  useLazyGetChannelDetailsQuery,
  upsertChannel,
  commsSlice,
  getAllFolders,
} from '@zonofi/seller-rtk-store';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import {
  SHARED_SVGS,
  ThemeContext,
  actionToastContent,
  globalStyles,
} from '@zonofi/shared';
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
import { Emoji } from 'emoji-picker-react';
import { CreateFolderModal } from '../create-folder-modal/create-folder-modal';
import CreateChannelModal from '../create-channel-modal/create-channel-modal';
import _ from 'lodash';
import Clipboard from '@react-native-clipboard/clipboard';
import { useGetNestedChannelList } from '@zonofi/comms-helpers';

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
  isEmpty: boolean;
};

interface Item {
  isFolder: boolean;
  id: string;
  name: string;
  iconId?: string;
  child?: Item[];
  isRoot: boolean;
  parentId?: string;
  unReadMessagesCount?: number;
  role?: 'ADMIN' | 'MEMBER' | null;
}

interface PopupItem {
  name: string;
  icon: JSX.Element; // Assuming JSX.Element for the icon, you can adjust it based on your Icon component type
  onClick: (() => void) | null;
  onListItemMoveHover?: () => void;
  onListItemMoveLeave?: () => void;
}

export const ChannelsSidePanelList = (props: IChannelsSidePanelListProps) => {
  const { theme } = React.useContext(ThemeContext);
  const [rightClickPopoverOpen, setRightClickPopoverOpen] =
    React.useState(false);
  const [moveFolderModalOpen, setMoveFolderModalOpen] = React.useState(false);
  const [moveChannelModalOpen, setMoveChannelModalOpen] = React.useState(false);
  const [warningModalOpen, setWarningModalOpen] = React.useState(false);
  const [isMoveDropdownOpen, setIsMoveDropdownOpen] = React.useState(false);

  const [renameFolderModalOpen, setRenameFolderModalOpen] =
    React.useState(false);
  const [renameChannelModalOpen, setRenameChannelModalOpen] =
    React.useState(false);
      const isUserPermittedToCreateChannel = useGetIsUserPermitted([
        'channel_write',
      ]);

      const [getChannels, channelListResponse] = useLazyGetChannelsQuery();
      const [getChannelDetails] = useLazyGetChannelDetailsQuery();

      const [appChannelList, setAppChannelList] = React.useState<Channel[]>([]);
      const [collapseOpenState, setCollapseOpenState] =
        React.useState<StringBooleanObject>({});
      const [selectedFolderData, setSelectedFolderData] =
        React.useState<selectedFolderType>({
          id: '',
          name: '',
          isEmpty: false,
        });
      const [selectedChannelData, setSelectedChannelData] =
        React.useState<selectedChannelType>({
          id: '',
          name: '',
          emojiId: '',
          folderId: undefined,
        });
      const [selectedMoveFolderId, setSelectedMoveFolderId] =
        React.useState('');
      const inviteId = useAppSelector(getUserData).inviteId || '';
      const workspaceId = useAppSelector(getWorkspace).id;
      const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
      const loggedInUser = useGetLoggedInUserType();
      const currentChannelId = useAppSelector(getCurrentChannelId);
      const channelListData = useAppSelector(getAllChannels);
      const folderListData = useAppSelector(getAllFolders);

      const [deleteFolder, deleteFolderResponse] = useDeleteFolderV2Mutation();

      const nestedChannelsList = useGetNestedChannelList();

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
      const [currentHoverItemAnchor, setCurrentHoveredItemAnchor] =
        React.useState<HTMLElement | null>(null);

      const handleItemClickForAnchor = (event: any) => {
        setAnchor(event.currentTarget);
      };
      const openAnchor = Boolean(anchor);

      React.useEffect(() => {
        if (deleteFolderResponse.isSuccess) {
          dispatch(updateCurrentChannel(Object.keys(channelListData)[0]));
          setWarningModalOpen(false);
          // props.onClose();
        }
      }, [deleteFolderResponse]);

      const getFolderItems = () => {
        return Object.values(folderListData)
          .filter((folder) => !folder.parentId)
          .map((folder) => {
            const children: {
              label: JSX.Element;
              callback: (event: any, item: any) => void;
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

                  callback: (event, item) => {
                    console.log('Save As > Option 1 clicked', event, item);
                    setSelectedMoveFolderId(subfolder.id);
                    selectedFolderData.id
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

                callback: (event, item) => {
                  console.log('Save As > Option 1 clicked', event, item);
                  setSelectedMoveFolderId(folder.id);

                  setMoveChannelModalOpen(true);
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
              callback: (event, item) => {
                console.log('Save As > Option 1 clicked', event, item);
                setSelectedMoveFolderId(folder.id);

                setMoveChannelModalOpen(true);
                setRightClickPopoverOpen(false);
              },
              items: children,
            };
          });
      };

      const menuItemsData = {
        label: (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              cursor: 'pointer',
            }}
          >
            <div
              style={{ marginRight: 8, alignItems: 'center', display: 'flex' }}
            >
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
        leftIcon: <img src={SHARED_SVGS.MoveChannelIcon} />,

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

            callback: (event, item) => {
              console.log('Save As > Option 1 clicked', event, item);
              setSelectedMoveFolderId('');

              setMoveChannelModalOpen(true);
              setRightClickPopoverOpen(false);
            },
            items: [],
          },
          ...getFolderItems(),
        ],
      };

      const createPopupItem = ({
        name,
        icon,
        onClick,
        onListItemMoveHover,
        onListItemMoveLeave,
      }: PopupItem) => (
        <>
          {name !== 'Move' && (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                padding: 12,
                cursor: 'pointer',
                width: '150px',
              }}
              onClick={() => {
                onClick && onClick();
              }}
              className="rightClickPopupItem"
              onMouseEnter={() => onListItemMoveHover && onListItemMoveHover()}
              onMouseLeave={() => onListItemMoveLeave && onListItemMoveLeave()}
            >
              <div
                style={{
                  marginRight: 8,
                  alignItems: 'center',
                  display: 'flex',
                }}
              >
                {' '}
                {icon}
              </div>
              <div
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: 14,
                  color: 'black',
                }}
              >
                {' '}
                {name}{' '}
              </div>
            </div>
          )}
          {name === 'Move' && (
            <NestedDropdown
              //@ts-ignore
              menuItemsData={menuItemsData}
              MenuProps={{
                elevation: 3,
                onClick: (e) => {
                  setCurrentHoveredItemAnchor(e.currentTarget);
                },
                style: { width: '250px' },
              }}
              ButtonProps={{
                variant: 'text',
                endIcon: null,
                style: {
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: 12,
                },
              }}
              onClick={() => console.log('Clicked')}
            />
          )}

          <></>
        </>
      );

      const popupItemContentForFolder: PopupItem[] = [
        {
          name: 'Create Channel',
          icon: <Icon name="globe" size={12} color="#808285" type="feather" />,
          onClick: () => {
            props.setCreateChannelModalOpen(true);
            setRightClickPopoverOpen(false);
          },
        },
        {
          name: 'Create Sub-folder',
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
          icon: (
            <Icon name="delete" size={12} color="#808285" type="antdesign" />
          ),
          onClick: () => {
            setRightClickPopoverOpen(false);
            setWarningModalOpen(true);
          },
        },
      ];

      const popupItemContentForSubFolder: PopupItem[] = [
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
          icon: (
            <Icon name="delete" size={12} color="#808285" type="antdesign" />
          ),
          onClick: () => {
            setRightClickPopoverOpen(false);
            setWarningModalOpen(true);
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
            props.openDetailsDrawer();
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
            Clipboard.setString(string);
            const actionToastContentData = actionToastContent({
              actionPerformed: 'copied',
              entity: 'link',
            });
            dispatch(
              commsSlice.actions.updateActionToastData({
                visibility: true,
                title: actionToastContentData.title,
                description: actionToastContentData.description,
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
            setIsMoveDropdownOpen(true);
          },
          onListItemMoveHover: () => {},
          onListItemMoveLeave: () => {},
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
          {(!selectedFolderData.isEmpty
            ? popupItemContentForFolder.filter(
                (item) => item.name !== 'Delete Folder'
              )
            : popupItemContentForFolder
          ).map((item) =>
            createPopupItem({
              name: item.name,
              icon: item.icon,
              onClick: item.onClick,
              onListItemMoveHover: item.onListItemMoveHover,
              onListItemMoveLeave: item.onListItemMoveLeave,
            })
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
          {(!selectedFolderData?.isEmpty
            ? popupItemContentForSubFolder.filter(
                (item) => item.name !== 'Delete Folder'
              )
            : popupItemContentForSubFolder
          ).map((item) =>
            createPopupItem({
              name: item.name,
              icon: item.icon,
              onClick: item.onClick,
              onListItemMoveHover: item.onListItemMoveHover,
              onListItemMoveLeave: item.onListItemMoveLeave,
            })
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
            createPopupItem({
              name: item.name,
              icon: item.icon,
              onClick: item.onClick,
              onListItemMoveHover: item.onListItemMoveHover,
              onListItemMoveLeave: item.onListItemMoveLeave,
            })
          )}
        </Popover>
      );

      const onChannelPress = (channelId: string) => {
        dispatch(updateCurrentChannel(channelId));
        dispatch(
          upsertChannel({
            id: channelId,
            unReadMessagesCount: 0,
          })
        );

        const channel = channelListData[channelId];
        if (!channel?.channelMembers) {
          getChannelDetails({
            channelId,
            workspaceId,
            sellerWorkspaceId:
              selectedPrincipal?.principalWorkspaceId || workspaceId,
          });
        }
      };

      const channelItem = (listItem: Item) => {
        const childExists = (listItem?.child || [])?.length > 0;
        const isChannel = !listItem?.isFolder;
        const isFolderOpen =
          collapseOpenState[listItem.id] === undefined
            ? true
            : collapseOpenState[listItem.id];
        const isParentFolder = listItem.isRoot && listItem.isFolder;

        let itemStyle: React.CSSProperties = { paddingRight: '4px' };
        if (listItem?.id === currentChannelId) {
          itemStyle = { background: '#E0F1FF', paddingRight: '4px' };
        }
        if (
          !isChannel &&
          selectedFolderData.id === listItem.id &&
          rightClickPopoverOpen
        ) {
          itemStyle = { background: '#0000000a', paddingRight: '4px' };
        }
        if (
          isChannel &&
          selectedChannelData.id === listItem.id &&
          rightClickPopoverOpen
        ) {
          itemStyle = { background: '#0000000a', paddingRight: '4px' };
        }

        let isItemHovered = false;

        return (
          <>
            <ListItemButton
              onMouseOver={(e) => {
                isItemHovered = true;
              }}
              onMouseLeave={(e) => {
                console.log('im here');
                isItemHovered = false;
              }}
              key={listItem.id}
              onClick={() => {
                isChannel && onChannelPress(listItem.id);
                setCollapseOpenState({
                  ...collapseOpenState,
                  [listItem.id]: !isFolderOpen,
                });
              }}
              sx={itemStyle}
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
                    setSelectedFolderData({ id: '', name: '', isEmpty: false });
                    setSelectedChannelData({
                      id: listItem.id,
                      name: listItem.name,
                      emojiId: listItem.iconId || '1f310',
                      folderId: listItem.parentId,
                    });
                  }
                  props.setSelectedFolderIdForCreateChannel(listItem.id);
                }
                e.preventDefault();
              }}
            >
              <ListItemIcon style={listItemIconStyle}>
                {listItem?.isFolder && (
                  <Icon
                    name={isFolderOpen ? 'caretdown' : 'caretright'}
                    style={{ marginRight: 8 }}
                    size={8}
                    color="#BFC0C2"
                    type="antdesign"
                  />
                )}

                {listItem?.isFolder && !isParentFolder ? (
                  <Icon
                    name="folder"
                    size={20}
                    color="#5995C7"
                    type="ionicon"
                  />
                ) : isParentFolder ? (
                  <Icon
                    name="megaphone"
                    size={20}
                    color="#5995C7"
                    type="foundation"
                  />
                ) : (
                  <Emoji unified={listItem.iconId || 'U+1F310'} size={16} />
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
                primary={
                  <>
                    {listItem?.name}
                    {listItem?.unReadMessagesCount ? (
                      <div
                        style={{
                          ...theme.fontConfig.semiBold,
                          color: '#FFFFFF',
                          fontSize: 10,
                          backgroundColor: '#4481b4',
                          borderRadius: 12,
                          paddingLeft: 4,
                          paddingRight: 4,
                          paddingTop: 1,
                          paddingBottom: 1,
                          marginLeft: 4,
                          width: 16,
                          height: 14,
                          textAlign: 'center',
                        }}
                      >
                        {listItem?.unReadMessagesCount}
                      </div>
                    ) : null}
                  </>
                }
              />
              {true && (
                <ListItemIcon
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'flex-end',
                  }}
                  className="addMembersIcon"
                >
                  {currentChannelId === listItem.id &&
                    listItem.role === 'ADMIN' &&
                    !listItem.isFolder &&
                    ['principal', 'cfa'].includes(loggedInUser) && (
                      <Icon
                        onPress={() => props.addChannelMembersModalOpen(false)}
                        name="user-plus"
                        type="feather"
                        size={16}
                        style={{ marginRight: 4 }}
                      />
                    )}
                  {(currentChannelId === listItem.id ||
                    (listItem.isFolder && true)) &&
                    (listItem.role === 'ADMIN' ||
                      (listItem.isFolder &&
                        isUserPermittedToCreateChannel)) && (
                      <Icon
                        onPress={(e) => {
                          handleItemClickForAnchor(e);
                          setRightClickPopoverOpen(true);
                          if (listItem.isFolder) {
                            setSelectedFolderData({
                              id: listItem.id,
                              name: listItem.name,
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
                          props.setSelectedFolderIdForCreateChannel(
                            listItem.id
                          );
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
                  })}
              </Collapse>
            )}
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
        let payload: ChannelListRequest = {
          inviteId,
          workspaceId,
          sellerWorkspaceId: workspaceId,
        };
        if (loggedInUser === 'distributor') {
          payload = {
            ...payload,
            principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
            inviteId: selectedPrincipal?.inviteId,
            sellerWorkspaceId:
              selectedPrincipal?.principalWorkspaceId === ''
                ? workspaceId
                : selectedPrincipal?.principalWorkspaceId ?? '',
          };
        }
        getChannels(payload);
      }, [selectedPrincipal]);

  React.useEffect(() => {
    if (
      channelListResponse?.isSuccess &&
      channelListResponse?.data &&
      channelListResponse?.data?.rootChannels?.length
    ) {
      const { rootChannels } = channelListResponse.data;
      const appSectionList =
        rootChannels?.filter((channel) => channel.type === 'app') ?? [];
      setAppChannelList(appSectionList);
    }
  }, [channelListResponse]);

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
        {channelListResponse?.isFetching
          ? items.map((item) => {
              return (
                <Skeleton
                  sx={{ height: '16px', ...globalStyles.m4 }}
                  animation="wave"
                />
              );
            })
          : nestedChannelsList?.map(channelItem)}
        <AppSection channnelList={appChannelList} />
      </List>
      <MoveFolderModal
        modalOpen={moveFolderModalOpen}
        setModalOpen={setMoveFolderModalOpen}
        isSubFolder={false}
        selectedFolderData={selectedFolderData}
        selectedMoveFolderId={selectedMoveFolderId}
      />
      <MoveChannelModal
        modalOpen={moveChannelModalOpen}
        setModalOpen={setMoveChannelModalOpen}
        selectedFolderIdForCreateChannel={selectedMoveFolderId}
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
            isEmpty: true,
          }}
        />
      )}
      {renameChannelModalOpen && (
        <CreateChannelModal
          createModalOpen={renameChannelModalOpen}
          setCreateModalOpen={setRenameChannelModalOpen}
          isRenameModal={true}
          channelData={selectedChannelData}
          selectedFolderIdForCreateChannel={selectedChannelData.folderId}
        />
      )}
      <WarningModal
        open={warningModalOpen}
        onClose={() => {
          setWarningModalOpen(false);
        }}
        heading="Delete Folder"
        content={
          'Are you sure, you want to delete folder? This action cannot be undone.'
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
              sellerWorkspaceId:
                selectedPrincipal?.principalWorkspaceId || workspaceId,
            });
          },
        }}
        primaryButtonColors={['#C93532', '#C93532']}
      />
    </div>
  );
};
