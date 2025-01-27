import React, { useMemo } from 'react';
import './segments-and-routes.scss';
import { NewSwitchTabs } from '@zonofi/shared';
import { SegmentActionsFooter } from '../segment-action/SegmentFooter';
import Icon from 'react-native-easy-icon';

interface SegmentsAndRoutesProps {
  setSelectedTab: React.Dispatch<React.SetStateAction<number>>;
  selectedTab: number;
  tabs: { tabName: string }[];
  children: React.ReactNode;
  selectedRoutes: number;
  onClearSelection: () => void;
  primaryBtnAction: () => void;
  isLoading: boolean;
  actionScreen?: string;
  selectedCustomerSegments: number;
  type: 'assign' | 'remove';
  onClose: () => void;
}

export const SegmentsAndRoutes: React.FC<SegmentsAndRoutesProps> = ({
  tabs,
  selectedTab,
  setSelectedTab,
  children,
  selectedRoutes,
  onClearSelection,
  primaryBtnAction,
  isLoading,
  actionScreen = 'Assign',
  selectedCustomerSegments,
  type,
  onClose,
}) => {
  const footerText = useMemo(() => {
    let text = '';
    if (selectedCustomerSegments > 0 && selectedRoutes > 0) {
      text = `${selectedCustomerSegments} Customer Segments, ${selectedRoutes} Routes Selected`;
    } else if (selectedCustomerSegments > 0) {
      text = `${selectedCustomerSegments} Customer Segments Selected`;
    } else if (selectedRoutes > 0) {
      text = `${selectedRoutes} Routes Selected`;
    }
    return text;
  }, [selectedCustomerSegments, selectedRoutes]);
  return (
    <div className="drawer">
      <div className="drawer-header primary-font-semibold">
        {type === 'assign' ? ' Assign' : ' Remove'} Segments/Routes
        <Icon type="antdesign" name="close" size={16} onPress={onClose} />
      </div>
      <div className="drawer-secondary-header ">
        <NewSwitchTabs
          tabs={tabs}
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
          tabButtonStyle={{
            height: 44,
          }}
        />
      </div>
      <div className="drawer-divider" />
      <div className="drawer-body">{children}</div>
      <div className="drawer-footer">
        <SegmentActionsFooter
          onClearSelection={onClearSelection}
          primaryBtnAction={primaryBtnAction}
          selectedCountText={footerText}
          primaryBtnIcon="save"
          primaryBtnText="Save"
          primaryBtnIconType="fontisto"
          iconSize={15}
          hideCloseButton={true}
          selectedSegments={selectedCustomerSegments + selectedRoutes}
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
