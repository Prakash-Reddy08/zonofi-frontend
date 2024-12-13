import { DrawerWrapper } from '@zonofi/commerce-common';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { colors } from '@zonofi/shared';
import React from 'react';
import './create-routes-channel.scss';
import { TabNavigation } from './views/tab-navigation';
export interface ICreateRoutesChannelProps {
  createDrawerOpen: boolean;
  setCreateDrawerOpen: (val: boolean) => void;
}
export const CreateRoutesChannel: React.FC<ICreateRoutesChannelProps> = ({
  createDrawerOpen,
  setCreateDrawerOpen,
}) => {
  const onCloseActionDrawer = () => {
    setCreateDrawerOpen(false);
  };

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
        <TabNavigation onCloseActionDrawer={onCloseActionDrawer} />
      </div>
    </DrawerWrapper>
  );
};
