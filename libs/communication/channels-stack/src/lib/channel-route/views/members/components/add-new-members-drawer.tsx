import { DrawerWrapper } from 'libs/communication/chats-stack/src/lib/chat-action-drawer/drawer-wrapper';
import React from 'react';
import { IChannelDetails } from '../../tab-navigation';

interface AddNewMembersDrawerProps {
  memberType: 'customer' | 'team-member';
  isOpen: boolean;
  onCloseActionDrawer: () => void;
  channelDetails: IChannelDetails;
}
export const AddNewMembersDrawer: React.FC<AddNewMembersDrawerProps> = ({
  isOpen,
  memberType,
  onCloseActionDrawer,
  channelDetails,
}) => {
  const [selectedCustomerIds, setSelectedCustomerIds] = React.useState<
    string[]
  >([]);
  const [selectedMemberIds, setSelectedMemberIds] = React.useState<string[]>(
    []
  );

  return (
    <DrawerWrapper open={isOpen} onClose={onCloseActionDrawer} width={'60%'}>
      <div className="create-route-channel-drawer">
        <div className="create-route-channel-drawer-header">
          <div className="create-route-channel-drawer-header-text ">
            <div className="create-route-channel-drawer-header-text-main primary-font-semibold">
              {(memberType === 'customer'
                ? 'Add Customers To '
                : 'Add Member To ') + channelDetails.name}
            </div>
          </div>
        </div>
      </div>
    </DrawerWrapper>
  );
};
