import React from 'react';
import './segments-and-routes.scss';
import { NewSwitchTabs } from '@zonofi/shared';
import { SegmentActionsFooter } from '../../../customers-data/components/segment-actions-footer';

interface SegmentsAndRoutesProps {
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
  selectedTab: number;
  tabs: { tabName: string }[];
  children: React.ReactNode;
  selectedSegments: number;
  onClearSelection: () => void;
  primaryBtnAction: () => void;
  isLoading: boolean;
  actionScreen?: string;
}

export const SegmentsAndRoutes: React.FC<SegmentsAndRoutesProps> = ({
  tabs,
  selectedTab,
  setSelectedTab,
  children,
  selectedSegments,
  onClearSelection,
  primaryBtnAction,
  isLoading,
  actionScreen = 'Assign',
}) => {
  return (
    <div className="drawer">
      <div className="drawer-header">
        <NewSwitchTabs
          tabs={tabs}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
          tabButtonStyle={{
            height: 44,
          }}
        />
      </div>
      <div className="divider" />
      <div className="drawer-body">{children}</div>
      <div className="drawer-footer">
        <SegmentActionsFooter
          onClearSelection={onClearSelection}
          primaryBtnAction={primaryBtnAction}
          selectedCountText={`${selectedSegments} Segments Selected`}
          primaryBtnIcon="save"
          primaryBtnText="Save"
          primaryBtnIconType="fontisto"
          iconSize={15}
          hideCloseButton={true}
          selectedSegments={selectedSegments}
          isLoading={isLoading}
          primaryBtnStyles={{
            width: '120px',
            height: '44px',
          }}
          bgColor={actionScreen === 'Remove' ? '#451314' : '#102a43'}
        />
      </div>
    </div>
  );
};
