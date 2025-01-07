import { DrawerWrapper } from '@zonofi/commerce-common';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { colors } from '@zonofi/shared';
import React from 'react';
import './create-routes-channel.scss';
import { IChannelDetails, TabNavigation } from './views/tab-navigation';
import { MultiToast } from '@zonofi/seller-design-system';
import {
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { IFolderOption } from './views/about/components/creatable-folder-select';
import { AddNewMembersDrawer } from './views/members/components/add-new-members-drawer';
export interface ICreateRoutesChannelProps {
  createDrawerOpen: boolean;
  setCreateDrawerOpen: (val: boolean) => void;
  folderId: string;
  selectedFolderOption: IFolderOption;
  disableFolderOption: boolean;
  sectionName: string;
}
export const CreateRoutesChannel: React.FC<ICreateRoutesChannelProps> = ({
  createDrawerOpen,
  setCreateDrawerOpen,
  folderId,
  disableFolderOption,
  selectedFolderOption,
  sectionName,
}) => {
  const onCloseActionDrawer = () => {
    setCreateDrawerOpen(false);
  };
  const [tab, setTab] = React.useState(0);
  const actionToastData = useAppSelector(getActionToastData);
  const [channelDetails, setChannelDetails] = React.useState<IChannelDetails>({
    id: '',
    name: '',
    folder: {
      label: selectedFolderOption.label,
      value: selectedFolderOption.value,
      level: selectedFolderOption.value === '' ? 0 : 1,
    },
    description: '',
    emojiId: '',
  });
  const [showAddCustomerModal, setShowAddCustomerModal] = React.useState(false);
  return (
    <DrawerWrapper
      open={createDrawerOpen}
      onClose={onCloseActionDrawer}
      width={'70%'}
    >
      <div className="create-route-channel-drawer">
        <div className="create-route-channel-drawer-header">
          <div className="create-route-channel-drawer-header-text ">
            <div className="create-route-channel-drawer-header-text-main primary-font-semibold">
              {tab === 0
                ? 'Creating Channel in ' + sectionName
                : 'Assign Member To ' + channelDetails.name}
            </div>
          </div>
          <COMMS_SVGS.CloseCross
            height={16}
            width={16}
            color={colors.black.color}
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <TabNavigation
          onCloseActionDrawer={onCloseActionDrawer}
          folderId={folderId}
          disableFolderOption={disableFolderOption}
          selectedFolderOption={selectedFolderOption}
          tab={tab}
          setTab={setTab}
          setChannelDetails={setChannelDetails}
          channelDetails={channelDetails}
          setShowAddCustomerModal={setShowAddCustomerModal}
        />
      </div>
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
      {showAddCustomerModal && (
        <AddNewMembersDrawer
          channelDetails={channelDetails}
          memberType="customer"
          onCloseActionDrawer={() => setShowAddCustomerModal(false)}
          isOpen={showAddCustomerModal}
        />
      )}
    </DrawerWrapper>
  );
};
