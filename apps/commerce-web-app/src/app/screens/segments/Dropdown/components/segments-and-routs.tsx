import React, { Children, ReactChildren, useState } from 'react';
import './segments-and-routs.scss';
import { NewSwitchTabs } from '@zonofi/shared';
import { SearchSegment } from './search-segments';

interface SegmentsAndRoutsProps {
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
  selectedTab: number;
  tabs: { tabName: string }[];
  dropdownStyles?: React.CSSProperties;
  clearAll: () => void;
  children: React.ReactNode;
  selectedSegments: number;
}

const SegmentsAndRouts: React.FC<SegmentsAndRoutsProps> = ({
  tabs,
  selectedTab,
  setSelectedTab,
  dropdownStyles,
  children,
  clearAll,
  selectedSegments,
}) => {
  return (
    <div className="dropdown" style={dropdownStyles}>
      <div className="dropdown-header">
        <NewSwitchTabs
          tabs={tabs}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
          tabButtonStyle={{
            height: 44,
          }}
          tabButtonContainerStyles={{ paddingLeft: 0 }}
        />
        <button className="clear-all" onClick={clearAll}>
          Clear All ({selectedSegments})
        </button>
      </div>
      <div className="divider" />
      <div className="dropdown-body">{children}</div>
    </div>
  );
};

export default SegmentsAndRouts;
