import {
  Avatar,
  NewSwitchTabs,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';

import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors, ThemeContext } from '@zonofi/shared';
import React from 'react';
import { GetString } from '@zonofi/zo-components';

interface DrawerHeaderProps {
  onCloseActionDrawer: () => void;
  action: string;
  setTab: React.Dispatch<React.SetStateAction<number>>;
  tab: number;
  tabs: {
    tabName: string;
    tabIcon: string;
  }[];
}

export const DrawerHeader: React.FC<DrawerHeaderProps> = ({
  onCloseActionDrawer,
  action,
  tab,
  setTab,
  tabs,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};

  return (
    <div
      style={{
        backgroundColor: '#fff',
        ...globalStyles.mB14,
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
      }}
    >
      <div
        className="header"
        style={{
          ...globalStyles.m0,
          ...globalStyles.p16,
          ...globalStyles.pB4
        }}
      >
        <div className="title">
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <GetString
              text={`${action} to:`}
              fontStyle="semibold"
              fontSize="16px"
              style={{ ...globalStyles.mR8 }}
            />
            <Avatar size={32} title={channelName ?? ''} />
            <span
              className="sub-heading"
              style={{ ...theme.fontConfig.semiBold, ...globalStyles.mL8 }}
            >
              {channelName}
            </span>
          </div>
        </div>
        <img src={SHARED_SVGS.CrossIcon} style={{ cursor: 'pointer' }} />
      </div>

      <NewSwitchTabs
        tabs={tabs}
        selectedTab={tab}
        setSelectedTab={setTab}
        tabButtonStyle={{
          minWidth: 100,
          marginRight: 10,
          height: 40,
        }}
      />
    </div>
  );
};
