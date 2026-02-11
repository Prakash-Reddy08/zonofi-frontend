import React from 'react';
import './fields-ops-header.scss';
import { useFiledsOpsHeader } from './hooks/use-fields-ops-header';
import { NewSwitchTabs, globalStyles } from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';

export const FieldsOpsHeader: React.FC = () => {
  const { tabs, selectedTab, setSelectedTab } = useFiledsOpsHeader();
  return (
    <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
      <GetString
        text="Field Ops"
        fontSize="16px"
        fontStyle="semibold"
        style={{ lineHeight: '22px', margin: '12px 16px' }}
      />
      <div className="fields-ops-header-container">
        <NewSwitchTabs
          tabs={tabs}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          tabButtonContainerStyles={{
            paddingLeft: 0,
            marginLeft: 0,
            paddingBottom: 0,
          }}
          tabTextStyle={{
            fontSize: '16px',
            lineHeight: '22px',
          }}
          tabButtonStyle={{
            // paddingLeft: 0,
            marginLeft: 0,
            paddingBottom: 0,
            // height: 52,
          }}
        />
      </div>
    </div>
  );
};
