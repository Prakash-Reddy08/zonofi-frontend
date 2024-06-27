import React, { useContext, useEffect, useState } from 'react';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Button, Drawer } from '@mui/material';
// import { GroupsPreview } from './groups-preview/groups-preview';
// import { StepsToSync } from './steps-to-sync';
import { AssignTeamMembersList } from './assign-team-members-list';
import {
  NotificationTypeEnum,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelsQuery,
} from '@zonofi/seller-rtk-store';
import {
  PushNotificationPopUp,
  triggerToast,
} from '@zonofi/seller-design-system';
import './styles.scss';

export const AssignTeamMembersThreadsDrawer: React.FC<{
  open: boolean;
  setOpen: (val: boolean) => any;
}> = ({ open, setOpen }) => {
  const { theme } = useContext(ThemeContext);
  const urlParams = new URLSearchParams(window.location.search);
  const [getChannels] = useLazyGetChannelsQuery();

  const inviteId = useAppSelector(getUserData).inviteId;
  const workspaceId = useAppSelector(getWorkspaceId);

  const showPreview = urlParams.get('showPreview');
  const [showGroupsPreview, setShowGroupsPreview] = useState(false);

  const onClose = () => {
    setOpen(false);
    setShowGroupsPreview(false);

    getChannels({
      inviteId,
      workspaceId,
      sellerWorkspaceId: workspaceId,
    });
  };

  useEffect(() => {
    if (showPreview) {
      setOpen(true);
      setShowGroupsPreview(true);
    }
  }, [showPreview]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      style={{
        backdropFilter: 'blur(8px)',
      }}
      id="sync-wapp-groups"
    >
      <div className="sync-wapp-groups-root">
        <div className="sync-wapp-groups-header">
          <div>
            <span
              className=" comms-font-size-medium"
              style={{ ...theme.fontConfig.semiBold }}
            >
              Assign Team Members
            </span>
          </div>
          <Button className="sync-wapp-groups-close">
            <img src={SHARED_SVGS.CloseIconOutline} onClick={onClose} />
          </Button>
        </div>
        <AssignTeamMembersList />
        {/* {showGroupsPreview ? (
          <GroupsPreview />
        ) : (
          <StepsToSync openPreview={() => setShowGroupsPreview(true)} />
        )} */}
      </div>
      <PushNotificationPopUp />
    </Drawer>
  );
};
