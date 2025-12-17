import {
  Avatar,
  NewSwitchTabs,
  SHARED_SVGS,
  Tooltip,
  globalStyles,
} from '@zonofi/shared';

import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors, ThemeContext } from '@zonofi/shared';
import React from 'react';
import { GetString, ZoAvatar } from '@zonofi/zo-components';

interface DrawerHeaderProps {
  onCloseActionDrawer: () => void;
  action: string;
  setTab: React.Dispatch<React.SetStateAction<number>>;
  tab: number;
  tabs: {
    tabName: string;
    tabIcon: string;
  }[];
  showTabs: boolean;
  showBackIcon: boolean;
  onGoback?: () => void;
  customerName?: string;
}

export const DrawerHeader: React.FC<DrawerHeaderProps> = ({
  onCloseActionDrawer,
  action,
  tab,
  setTab,
  tabs,
  showTabs,
  showBackIcon,
  onGoback,
  customerName,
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
          ...globalStyles.pT8,
          ...globalStyles.pB8,
        }}
      >
        {showBackIcon ? (
          <img
            src={SHARED_SVGS.BackArrowLT}
            style={{ width: 14, height: 20, cursor: 'pointer' }}
            onClick={() => {
              onGoback && onGoback();
            }}
          />
        ) : null}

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
            {/* <Avatar size={32} title={(customerName || channelName) ?? ''} /> */}
            <ZoAvatar title={(customerName || channelName) ?? ''} />
            <span
              className="sub-heading"
              style={{ ...theme.fontConfig.regular, ...globalStyles.m8 }}
            >
              {customerName || channelName}
            </span>
          </div>
        </div>
        <Tooltip title="Close">
          <div className="close" onClick={onCloseActionDrawer}>
            <img
              src={SHARED_SVGS.CrossIcon}
              // onClick={onCloseActionDrawer}
              alt="crossIcon"
            />
          </div>
        </Tooltip>
      </div>
      {showTabs ? (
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
      ) : null}
    </div>
  );
};
