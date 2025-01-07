import React from 'react';
import './members-table-header.scss';
import { SwitchTabs } from '@zonofi/seller-design-system';
import { ZoButton } from '@zonofi/zo-components';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface MembersTableHeaderProps {
  tabs: string[];
  selectedTab: number;
  setSelectedTab: (tab: number) => void;
  buttonLabel: string;
  onButtonClick: () => void;
}
export const MembersTableHeader: React.FC<MembersTableHeaderProps> = ({
  tabs,
  selectedTab,
  setSelectedTab,
  buttonLabel,
  onButtonClick,
}) => {
  return (
    <div className="members-table-wrapper">
      <SwitchTabs
        tabs={tabs}
        selectedTab={selectedTab}
        setSelectedTab={setSelectedTab}
        dropDownTabs={[]}
        tabStyles={{
          borderTopLeftRadius: 50,
          borderBottomLeftRadius: 50,
          borderTopRightRadius: 50,
          borderBottomRightRadius: 50,
          marginLeft: 8,
        }}
      />
      <ZoButton
        label={buttonLabel}
        variant="primary"
        size="small"
        startIcon={
          <img
            src={COMMS_SVGS.AddIconSvg}
            alt=""
            height={'20px'}
            width={'20px'}
          />
        }
        style={{ marginLeft: 'auto' }}
        onClick={onButtonClick}
      />
    </div>
  );
};
