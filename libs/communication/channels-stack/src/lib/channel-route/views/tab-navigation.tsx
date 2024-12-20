import React from 'react';
import './tab-navigation.scss';
import { About } from './about/about';
import { Members } from './members/members';
import { Footer } from './footer';
import { useTabNavigation } from '../hooks/useTabNavigation';
import { IFolderOption } from './about/components/creatable-folder-select';

export type IChannelDetails = {
  id: string;
  name: string;
  folder: IFolderOption;
  description: string;
  emojiId: string;
};
interface TabNavigationProps {
  onCloseActionDrawer: () => void;
  parentSectionId: string;
}
export const TabNavigation: React.FC<TabNavigationProps> = ({
  onCloseActionDrawer,
  parentSectionId,
}) => {
  const {
    channelDetails,
    setChannelDetails,
    footerLabel,
    showIcon,
    handleFooterBtnClick,
    tab,
    selectedCustomerIds,
    setSelectedCustomerIds,
    selectedMemberIds,
    setSelectedMemberIds,
    refreshChannelData,
    setRefreshChannelData,
    addMembersResponse,
    createChannelResponse,
    clearSelectedMembers,
  } = useTabNavigation({ onCloseActionDrawer });

  return (
    <>
      <div className="tab-navigation">
        <div className="tab-navigation-tabs">
          {tab === 0 ? (
            <About
              parentSectionId={parentSectionId}
              channelDetails={channelDetails}
              setChannelDetails={setChannelDetails}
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
            />
          ) : null}
        </div>
      </div>
      {(tab === 0 ||
        selectedCustomerIds.length > 0 ||
        selectedMemberIds.length > 0) && (
        <div className={`tab-navigation-footer ${tab === 0 && 'text-end'}`}>
          <Footer
            label={footerLabel}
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
