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
import * as React from 'react';
import { AppSection } from './app-section';
import './styles.css';
import { useGetNestedChannelList } from '@zonofi/comms-helpers';
import { ChannelItem } from './channel-item';
import { ChannelListModals } from './channel-list-modals';
import Icon from 'react-native-easy-icon';
import { COMMS_SVGS } from '@zonofi/communication-components';

export interface IChannelsSidePanelListProps {
  openDetailsDrawer: () => void;
  setSelectedFolderIdForCreateChannel: (val: string) => void;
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
            : selectedPrincipal?.principalWorkspaceId ?? '',
      };
    }
    getChannels(payload);
  }, [selectedPrincipal]);

  const items = Array.from({ length: 30 }, (_, index) => `Item ${index + 1}`);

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
        // borderTopWidth: 1,
        borderBottomWidth: 0,
        borderRightWidth: 0,
        // overflowX: 'hidden',
      }}
    >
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
            : nestedChannelsList?.map((chnl) => (
                <ChannelItem
                  {...props}
                  listItem={chnl}
                  key={chnl.id}
                  selectedFolderData={selectedFolderData}
                  rightClickPopoverOpen={rightClickPopoverOpen}
                  selectedChannelData={selectedChannelData}
                  setRightClickPopoverOpen={setRightClickPopoverOpen}
                  setSelectedFolderData={setSelectedFolderData}
                  setSelectedChannelData={setSelectedChannelData}
                  setRenameFolderModalOpen={setRenameFolderModalOpen}
                  setWarningModalOpen={setWarningModalOpen}
                  setRenameSubfolderOpen={setRenameSubfolderOpen}
                  setRenameChannelModalOpen={setRenameChannelModalOpen}
                  setSelectedMoveFolderId={setSelectedMoveFolderId}
                  setMoveFolderModalOpen={setMoveFolderModalOpen}
                  setMoveChannelModalOpen={setMoveChannelModalOpen}
                />
              ))}
        </Collapse>
        <Collapse
          in={!collapseChannel}
          timeout="auto"
          unmountOnExit
          style={{
            width: '100%',
          }}
        >
          <ListItemButton onClick={() => {}}>
            <ListItemIcon style={{ display: 'flex', alignItems: 'center' }}>
              <Icon
                name={'caretright'}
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
          <Collapse in={true} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton
                sx={{
                  pl: 4,
                }}
                onClick={props.onSyncWhatsAppGroups}
              >
                <ListItemIcon style={{ marginRight: 8 }}>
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
                    color: '#808285',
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
        <AppSection />
      </List>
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
