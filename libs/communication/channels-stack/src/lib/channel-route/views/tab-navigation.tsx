import React from 'react';
import './tab-navigation.scss';
import { About } from './about/about';
import { Members } from './members/members';
import { Footer } from './footer';
import { useTabNavigation } from '../hooks/useTabNavigation';
import { IFolderOption } from './about/components/creatable-folder-select';
import { ChannelDetails } from '@zonofi/seller-rtk-store';

export type IChannelDetails = {
  id: string;
  name: string;
  folder: IFolderOption;
  description: string;
  emojiId: string;
  transactionType?: ChannelDetails['transactionType'];
};
interface TabNavigationProps {
  onCloseActionDrawer: () => void;
  folderId: string;
  selectedFolderOption: IFolderOption;
  disableFolderOption: boolean;
  tab: number;
  setTab: React.Dispatch<React.SetStateAction<number>>;
  setChannelDetails: React.Dispatch<React.SetStateAction<IChannelDetails>>;
  channelDetails: IChannelDetails;
  setShowAddCustomerModal?: React.Dispatch<React.SetStateAction<boolean>>;
}
export const TabNavigation: React.FC<TabNavigationProps> = ({
  onCloseActionDrawer,
  folderId,
  disableFolderOption,
  selectedFolderOption,
  channelDetails,
  setChannelDetails,
  setTab,
  tab,
  setShowAddCustomerModal,
}) => {
  const {
    footerLabel,
    showIcon,
    handleFooterBtnClick,
    selectedCustomerIds,
    setSelectedCustomerIds,
    selectedMemberIds,
    setSelectedMemberIds,
    refreshChannelData,
    setRefreshChannelData,
    addMembersResponse,
    createChannelResponse,
    clearSelectedMembers,
  } = useTabNavigation({
    channelDetails,
    setChannelDetails,
    setTab,
    tab,
    onCloseActionDrawer,
    folderId,
    tabs: [{ tabName: 'About' }, { tabName: 'Members' }],
  });

  return (
    <>
      <div className="tab-navigation">
        <div className="tab-navigation-tabs">
          {tab === 0 ? (
            <About
              folderId={selectedFolderOption.value.trim() || folderId}
              channelDetails={channelDetails}
              setChannelDetails={setChannelDetails}
              disableFolderOption={disableFolderOption}
              selectedFolderOption={selectedFolderOption}
            />
          ) : tab === 1 && channelDetails.id ? (
            <Members
              channelId={channelDetails.id}
              selectedCustomerIds={selectedCustomerIds}
              setSelectedCustomerIds={setSelectedCustomerIds}
              selectedMemberIds={selectedMemberIds}
              setSelectedMemberIds={setSelectedMemberIds}
              setRefreshChannelData={setRefreshChannelData}
              refreshChannelData={refreshChannelData}
              membersToShow="all"
              setShowAddCustomerModal={setShowAddCustomerModal}
            />
          ) : null}
        </div>
      </div>
      {(tab === 0 ||
        selectedCustomerIds.length > 0 ||
        selectedMemberIds.length > 0) && (
        <div className={`tab-navigation-footer ${tab === 0 && 'text-end'}`}>
          <Footer
            label={footerLabel || ''}
            onClick={handleFooterBtnClick}
            showIcon={showIcon}
            showText={tab === 1}
            selectedMemberIds={selectedMemberIds}
            selectedCustomerIds={selectedCustomerIds}
            disablePrimaryBtn={!channelDetails.name.trim()}
            isLoading={
              tab === 0
                ? createChannelResponse.isLoading
                : addMembersResponse.isLoading
            }
            clearAction={clearSelectedMembers}
          />
        </div>
      )}
    </>
  );
};
