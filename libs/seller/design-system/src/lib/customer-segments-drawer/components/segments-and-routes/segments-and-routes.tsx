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
  preSelectedSegmentIds?: string[];
  preSelectedRoutesIds?: string[];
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
  preSelectedSegmentIds,
  preSelectedRoutesIds,
}) => {
  const footerText = useMemo(() => {
    console.log(
      'preSelectedSegmentIds',
      preSelectedSegmentIds,
      ' preSelectedRoutesIds',
      preSelectedRoutesIds
    );
    let text = '';
    if (selectedCustomerSegments > 0 && selectedRoutes > 0) {
      text = `${
        selectedCustomerSegments - (preSelectedSegmentIds?.length || 0)
      } Customer Segments, ${
        selectedRoutes - (preSelectedRoutesIds?.length || 0)
      } Routes Selected`;
    } else if (selectedCustomerSegments > 0) {
      text = `${
        selectedCustomerSegments - (preSelectedSegmentIds?.length || 0)
      } Customer Segments Selected`;
    } else if (selectedRoutes > 0) {
      text = `${
        selectedRoutes - (preSelectedRoutesIds?.length || 0)
      } Routes Selected`;
    }
    return text;
  }, [
    selectedCustomerSegments,
    selectedRoutes,
    preSelectedRoutesIds,
    preSelectedSegmentIds,
  ]);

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
