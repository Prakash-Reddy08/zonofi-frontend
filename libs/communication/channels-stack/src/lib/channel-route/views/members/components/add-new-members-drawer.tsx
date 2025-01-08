import React from 'react';
import { IChannelDetails } from '../../tab-navigation';
import { Members } from '../members';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { Footer } from '../../footer';
import './add-new-members-drawer.scss';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { colors } from '@zonofi/shared';
interface AddNewMembersDrawerProps {
  memberType: 'customers' | 'teamMembers';
  isOpen: boolean;
  onCloseActionDrawer: () => void;
  channelDetails: IChannelDetails;
  refreshChannelData: boolean;
}
export const AddNewMembersDrawer: React.FC<AddNewMembersDrawerProps> = ({
  isOpen,
  memberType,
  onCloseActionDrawer,
  channelDetails,
  refreshChannelData,
}) => {
  const [selectedCustomerIds, setSelectedCustomerIds] = React.useState<
    string[]
  >([]);
  const [selectedMemberIds, setSelectedMemberIds] = React.useState<string[]>(
    []
  );

  return (
    <DrawerWrapper
      open={isOpen}
      onClose={() => {
        setSelectedCustomerIds([]);
        setSelectedMemberIds([]);
        onCloseActionDrawer();
      }}
      width={'60%'}
    >
      <div className="create-route-channel-drawer">
        <div className="create-route-channel-drawer-header">
          <div className="create-route-channel-drawer-header-text ">
            <div className="create-route-channel-drawer-header-text-main primary-font-semibold">
              {(memberType === 'customers'
                ? 'Add Customers To '
                : 'Add Member To ') + channelDetails.name}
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
        <div className="divider" />
        <div className="channel-details-add-members">
          <div className="channel-details-add-members-content">
            <Members
              channelId={channelDetails.id}
              selectedCustomerIds={selectedCustomerIds}
              setSelectedCustomerIds={setSelectedCustomerIds}
              selectedMemberIds={selectedMemberIds}
              setSelectedMemberIds={setSelectedMemberIds}
              refreshChannelData={refreshChannelData}
              membersToShow="not-existing"
              currentTab={memberType === 'customers' ? 0 : 1}
              hideTabs={true}
            />
          </div>
          {(selectedCustomerIds.length > 0 || selectedMemberIds.length > 0) && (
            <div className="channel-details-add-members-footer">
              <Footer
                label={'Add'}
                onClick={() => {}}
                showIcon={false}
                showText={true}
                selectedMemberIds={selectedMemberIds}
                selectedCustomerIds={selectedCustomerIds}
                disablePrimaryBtn={false}
                isLoading={false}
                clearAction={() => {}}
              />
            </div>
          )}
        </div>
      </div>
    </DrawerWrapper>
  );
};
