import React from 'react';
import { Members } from '../../channel-route/views/members/members';
import { Footer } from '../../channel-route/views/footer';

interface ChannelMembersViewProps {
  channelId: string;
  selectedCustomerIds: string[];
  setSelectedCustomerIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedMemberIds: string[];
  setSelectedMemberIds: React.Dispatch<React.SetStateAction<string[]>>;
  refreshChannelData: boolean;
  setRefreshChannelData: React.Dispatch<React.SetStateAction<boolean>>;
  footerLabel: string;
  handleFooterBtnClick: () => void;
  isLoading: boolean;
  clearSelectedMembers: () => void;
  setAddMembersModalDetails?: React.Dispatch<
    React.SetStateAction<{
      isOpen: boolean;
      membersType: 'customers' | 'teamMembers' | undefined;
    }>
  >;
}
export const ChannelMembersView: React.FC<ChannelMembersViewProps> = ({
  channelId,
  selectedCustomerIds,
  setSelectedCustomerIds,
  selectedMemberIds,
  setSelectedMemberIds,
  setRefreshChannelData,
  refreshChannelData,
  footerLabel,
  handleFooterBtnClick,
  isLoading,
  clearSelectedMembers,
  setAddMembersModalDetails,
}) => {
  return (
    <>
      <Members
        channelId={channelId}
        selectedCustomerIds={selectedCustomerIds}
        setSelectedCustomerIds={setSelectedCustomerIds}
        selectedMemberIds={selectedMemberIds}
        setSelectedMemberIds={setSelectedMemberIds}
        refreshChannelData={refreshChannelData}
        style={{ margin: '8px 16px' }}
        isDetailsView={true}
        membersToShow="existing"
        setAddMembersModalDetails={setAddMembersModalDetails}
      />
      {(selectedCustomerIds.length > 0 || selectedMemberIds.length > 0) && (
        <div className={`channel-details-tab-navigation-footer`}>
          <Footer
            label={footerLabel || ''}
            onClick={handleFooterBtnClick}
            showIcon={false}
            showText={true}
            selectedMemberIds={selectedMemberIds}
            selectedCustomerIds={selectedCustomerIds}
            disablePrimaryBtn={false}
            isLoading={isLoading}
            clearAction={clearSelectedMembers}
          />
        </div>
      )}
    </>
  );
};
