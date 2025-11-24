import {
  Collapse,
  List,
  ListItemButton,
  ListItemIcon,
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
  useCreateFolderMutation,
  getChannelListSearchQuery,
  getIsUnreadSwitchEnabled,
} from '@zonofi/seller-rtk-store';
import {
  EmptyViewNew,
  SHARED_PNGS,
  Theme,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import * as React from 'react';
import { AppSection } from './app-section';
import './styles.css';
import {
  ChannelListItem,
  useGetNestedChannelList,
} from '@zonofi/comms-helpers';
import { ChannelItem, ChannelItemProps } from './channel-item';
import { ChannelListModals } from './channel-list-modals';
import Icon from 'react-native-easy-icon';
import { WhatsAppChannel } from './whatsapp-channel';
import { IFolderOption } from '../channel-route/views/about/components/creatable-folder-select';
import { isEmpty } from 'lodash';

export interface IChannelsSidePanelListProps {
  openDetailsDrawer: () => void;
  setSelectedFolderIdForCreateChannel: (val?: string) => void;
  setCreateChannelModalOpen: (val: boolean) => void;
  setCreateSubFolderModalOpen: (val: boolean) => void;
  addChannelMembersModalOpen: (isCreate: boolean) => void;
  onSyncWhatsAppGroups: () => void;
}

export type SelectedFolderType = {
  id: string;
  name: string;
  isEmpty: boolean;
  colorCode?: string;
  shadeVariation?: string;
  parentId?: string;
};

export type SelectedChannelType = {
  id: string;
  name: string;
  emojiId: string;
  folderId: string | undefined;
};

export const ChannelsSidePanelList = (props: IChannelsSidePanelListProps) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const [rightClickPopoverOpen, setRightClickPopoverOpen] =
    React.useState(false);
  const [moveFolderModalOpen, setMoveFolderModalOpen] = React.useState(false);
  const [moveChannelModalOpen, setMoveChannelModalOpen] = React.useState(false);
  const [warningModalOpen, setWarningModalOpen] = React.useState(false);
  const [renameSubfolderOpen, setRenameSubfolderOpen] = React.useState(false);
  const [renameFolderModalOpen, setRenameFolderModalOpen] =
    React.useState(false);
  const [renameChannelModalOpen, setRenameChannelModalOpen] =
    React.useState(false);
  const [collapseChannel, setCollapseChannel] = React.useState(false);
  const [getChannels, channelListResponse] = useLazyGetChannelsQuery();
  const [selectedSectionId, setSelectedSectionId] = React.useState<
    string | undefined
  >(undefined);
  const [selectedFolderId, setSelectedFolderId] = React.useState<
    string | undefined
  >(undefined);
  const [selectedPopupAction, setSelectedPopupAction] = React.useState<
    'create-folder' | 'create-channel' | undefined
  >(undefined);
  const [selectedFolderOption, setSelectedFolderOption] =
    React.useState<IFolderOption>({
      value: '',
      label: '',
      level: 0,
    });
  const [sectionName, setSectionName] = React.useState('');
  const [disableFolderOption, setDisableFolderOption] =
    React.useState<boolean>(false);
  const [createFolderAPI, createFolderAPIResponse] = useCreateFolderMutation();

  const [folderName, setFolderName] = React.useState('');
  const [selectedFolderData, setSelectedFolderData] =
    React.useState<SelectedFolderType>({
      id: '',
      name: '',
      isEmpty: false,
      colorCode: '',
      parentId: '',
    });
  const [selectedChannelData, setSelectedChannelData] =
    React.useState<SelectedChannelType>({
      id: '',
      name: '',
      emojiId: '',
      folderId: undefined,
    });
  const [selectedMoveFolderId, setSelectedMoveFolderId] = React.useState('');
  const inviteId = useAppSelector(getUserData).inviteId || '';
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isUnreadSwitchEnabled = useAppSelector(getIsUnreadSwitchEnabled);
  const channelListSearchQuery = useAppSelector(getChannelListSearchQuery);
  const loggedInUser = useGetLoggedInUserType();

  const nestedChannelsList = useGetNestedChannelList();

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
            : (selectedPrincipal?.principalWorkspaceId ?? ''),
      };
    }
    getChannels(payload);
  }, [selectedPrincipal]);

  const items = Array.from({ length: 30 }, (_, index) => `Item ${index + 1}`);
  const onCreateFolder = (folderName: string, id: string) => {
    createFolderAPI({
      workspaceId: workspaceId,
      inviteId,
      body: {
        name: folderName,
        parentId: id,
        sellerWorkspaceId:
          selectedPrincipal?.workspaceId === ''
            ? workspaceId
            : selectedPrincipal?.workspaceId,
      },
    });
  };

  React.useEffect(() => {
    if (createFolderAPIResponse.isSuccess) {
      setSelectedFolderId(undefined);
      setFolderName('');
    }
  }, [createFolderAPIResponse]);
  const channelItemProps: ChannelItemProps = {
    ...props,
    selectedFolderData,
    rightClickPopoverOpen,
    selectedChannelData,
    setRightClickPopoverOpen,
    setSelectedFolderData,
    setSelectedChannelData,
    setRenameFolderModalOpen,
    setWarningModalOpen,
    setRenameSubfolderOpen,
    setRenameChannelModalOpen,
    setSelectedMoveFolderId,
    setMoveFolderModalOpen,
    setMoveChannelModalOpen,
    selectedFolderId,
    setSelectedFolderId,
    onCreateFolder,
    isCreatingFolder: createFolderAPIResponse.isLoading,
    selectedPopupAction,
    setSelectedPopupAction,
    listItem: {
      isFolder: false,
      id: '',
      name: '',
      isRoot: false,
    },
    setSelectedFolderOption,
    setDisableFolderOption,
    level: 0,
    setSectionName,
    parentSectionName: '',
    setSelectedSectionId,
    parentSectionId: '',
  };
  function formatToTitleCase(input: string): string {
    return input
      .split('_')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) // Capitalize each word
      .join(' ');
  }
  const getFolderIdsArray = (
    nestedChannelsList: ChannelListItem[],
    folderIds: string[]
  ): string[] => {
    nestedChannelsList?.forEach((list) => {
      if (list.id) {
        folderIds.push(list.id);
        getFolderIdsArray(list.child || [], folderIds);
      }
    });
    return folderIds;
  };

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'flex-start',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        overflowY: 'auto',
        borderColor: '#BFC0C2',
        borderStyle: 'solid',
        borderLeftWidth: 0,
        borderTopWidth: 0,
        flex: 1,
        // borderTopWidth: 1,
        borderBottomWidth: 0,
        borderRightWidth: 0,
        // overflowX: 'hidden',
      }}
    >
      {channelListResponse?.isFetching && (
        <List
          sx={{
            ...globalStyles.width100,
            ...globalStyles.height100,
            overflow: 'auto',
          }}
          component="nav"
          aria-labelledby="nested-list-subheader"
        >
          {loggedInUser === 'distributor' && (
            <ListItemButton
              onClick={() => {
                setCollapseChannel(!collapseChannel);
              }}
              style={{
                width: '100%',
              }}
            >
              <ListItemIcon style={styles.listItemIcon}>
                <Icon
                  name={!collapseChannel ? 'caretdown' : 'caretright'}
                  style={{ marginRight: 8 }}
                  size={8}
                  color={colors.grey.color}
                  type="antdesign"
                />
              </ListItemIcon>
              <div
                style={styles.channelHeaderText}
                className="comms-font-size-regular"
              >
                ALL CHANNELS
              </div>
            </ListItemButton>
          )}
          {/* {loggedInUser === 'principal' || loggedInUser === 'cfa' ? (
          <WhatsAppChannel
            {...channelItemProps}
            onSyncWhatsAppGroups={props?.onSyncWhatsAppGroups}
          />
        ) : null} */}
          <Collapse
            in={!collapseChannel}
            timeout="auto"
            unmountOnExit
            style={{
              width: '100%',
            }}
          >
            {items.map((item, index) => {
              return (
                <Skeleton
                  sx={{ height: '16px', ...globalStyles.m4 }}
                  animation="wave"
                  key={index}
                />
              );
            })}
          </Collapse>
          {/* <AppSection /> */}
        </List>
      )}
      {!isEmpty(nestedChannelsList) && (
        <List
          sx={{
            ...globalStyles.width100,
            ...globalStyles.height100,
            overflow: 'auto',
          }}
          component="nav"
          aria-labelledby="nested-list-subheader"
        >
          {loggedInUser === 'distributor' && (
            <ListItemButton
              onClick={() => {
                setCollapseChannel(!collapseChannel);
              }}
              style={{
                width: '100%',
              }}
            >
              <ListItemIcon style={styles.listItemIcon}>
                <Icon
                  name={!collapseChannel ? 'caretdown' : 'caretright'}
                  style={{ marginRight: 8 }}
                  size={8}
                  color={colors.grey.color}
                  type="antdesign"
                />
              </ListItemIcon>
              <div
                style={styles.channelHeaderText}
                className="comms-font-size-regular"
              >
                ALL CHANNELS
              </div>
            </ListItemButton>
          )}
          {/* {loggedInUser === 'principal' || loggedInUser === 'cfa' ? (
          <WhatsAppChannel
            {...channelItemProps}
            onSyncWhatsAppGroups={props?.onSyncWhatsAppGroups}
          />
        ) : null} */}
          <Collapse
            in={!collapseChannel}
            timeout="auto"
            unmountOnExit
            style={{
              width: '100%',
            }}
          >
            {channelListResponse?.isFetching
              ? items.map((item, index) => {
                  return (
                    <Skeleton
                      sx={{ height: '16px', ...globalStyles.m4 }}
                      animation="wave"
                      key={index}
                    />
                  );
                })
              : nestedChannelsList?.map((chnl) => {
                  return (
                    <ChannelItem
                      {...channelItemProps}
                      listItem={chnl}
                      key={chnl.id}
                      parentSectionName={formatToTitleCase(chnl.name)}
                      parentSectionId={chnl.id}
                    />
                  );
                })}
          </Collapse>
          {/* <AppSection /> */}
        </List>
      )}
      {!channelListResponse?.isFetching &&
        !channelListResponse?.isUninitialized &&
        isEmpty(nestedChannelsList) && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
            }}
          >
            {channelListSearchQuery ? (
              isUnreadSwitchEnabled ? (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoUnreadMessages}
                  heading={'No Unread Messages'}
                  text="You're all caught up. No unread messages across your connected channels"
                  textContainerStyles={{
                    width: '250px',
                  }}
                />
              ) : (
                <EmptyViewNew
                  imageUrl={SHARED_PNGS.NoSearchResultsImage}
                  heading={'No Search Results Found'}
                  text="We couldn’t find any channel matching your search. Try a different keyword."
                  textContainerStyles={{
                    width: '250px',
                  }}
                />
              )
            ) : (
              <EmptyViewNew
                imageUrl={SHARED_PNGS.NoChannelsImage}
                heading={'No Channels Available'}
                text="No channels available. Channels help you manage business communication through WhatsApp or other platforms"
                textContainerStyles={{
                  width: '230px',
                }}
              />
            )}
          </div>
        )}
      <ChannelListModals
        moveFolderModalOpen={moveFolderModalOpen}
        setMoveFolderModalOpen={setMoveFolderModalOpen}
        selectedFolderData={selectedFolderData}
        selectedMoveFolderId={selectedMoveFolderId}
        moveChannelModalOpen={moveChannelModalOpen}
        setMoveChannelModalOpen={setMoveChannelModalOpen}
        selectedChannelData={selectedChannelData}
        renameFolderModalOpen={renameFolderModalOpen}
        setRenameFolderModalOpen={setRenameFolderModalOpen}
        renameSubfolderOpen={renameSubfolderOpen}
        setRenameSubfolderOpen={setRenameSubfolderOpen}
        renameChannelModalOpen={renameChannelModalOpen}
        setRenameChannelModalOpen={setRenameChannelModalOpen}
        warningModalOpen={warningModalOpen}
        setWarningModalOpen={setWarningModalOpen}
        selectedPopupAction={selectedPopupAction}
        setSelectedPopupAction={setSelectedPopupAction}
        selectedSectionId={selectedSectionId}
        selectedFolderOption={selectedFolderOption}
        disableFolderOption={disableFolderOption}
        sectionName={sectionName}
        selectedFolderId={selectedFolderId}
      />
    </div>
  );
};

type skey = 'channelHeaderText' | 'listItemIcon';

const getStyles = (theme: Theme): Record<skey, React.CSSProperties> => ({
  channelHeaderText: {
    ...theme.fontConfig.bold,
    color: colors.raisinBlack.secondary,
  },
  listItemIcon: {
    width: 'auto',
    minWidth: 0,
    height: 24,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
});
