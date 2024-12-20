import { DrawerWrapper } from '@zonofi/commerce-common';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { colors } from '@zonofi/shared';
import React from 'react';
import './create-routes-channel.scss';
import { TabNavigation } from './views/tab-navigation';
import { MultiToast } from '@zonofi/seller-design-system';
import {
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
export interface ICreateRoutesChannelProps {
  createDrawerOpen: boolean;
  setCreateDrawerOpen: (val: boolean) => void;
  sectionId: string;
}
export const CreateRoutesChannel: React.FC<ICreateRoutesChannelProps> = ({
  createDrawerOpen,
  setCreateDrawerOpen,
  sectionId,
}) => {
  const onCloseActionDrawer = () => {
    setCreateDrawerOpen(false);
  };
  const actionToastData = useAppSelector(getActionToastData);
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
              Creating Channel in route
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
          parentSectionId={sectionId}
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
    </DrawerWrapper>
  );
};
