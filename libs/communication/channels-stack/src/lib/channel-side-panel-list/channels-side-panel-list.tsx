import { List, Skeleton } from '@mui/material';
import {
  getUserData,
  getWorkspace,
  useAppSelector,
  useLazyGetChannelsQuery,
  getSelectedPrincipalAccount,
  ChannelListRequest,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { globalStyles } from '@zonofi/shared';
import * as React from 'react';
import { AppSection } from './app-section';
import './styles.css';
import { useGetNestedChannelList } from '@zonofi/comms-helpers';
import { ChannelItem } from './channel-item';
import { ChannelListModals } from './channel-list-modals';

export interface IChannelsSidePanelListProps {
  openDetailsDrawer: () => void;
  setSelectedFolderIdForCreateChannel: (val: string) => void;
  setCreateChannelModalOpen: (val: boolean) => void;
  setCreateSubFolderModalOpen: (val: boolean) => void;
  addChannelMembersModalOpen: (isCreate: boolean) => void;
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
  const workspaceId = useAppSelector(getWorkspace).id;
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
        alignItems: 'center',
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
