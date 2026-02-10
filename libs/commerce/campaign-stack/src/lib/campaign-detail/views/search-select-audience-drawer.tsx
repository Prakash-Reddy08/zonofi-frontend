import React from 'react';
import { DrawerWrapperNew } from '@zonofi/zo-components';
import './search-select-audience-drawer.scss';
import { DynamicSegmentsScreen } from '../../create-campaigns/views/dynamic-segments';
import { GroupsScreen } from '../../create-campaigns/views/groups';
import { AudienceSearchFooter } from '../section/audience-search-footer';

interface SearchSelectAudienceDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  audienceType:
    | 'Routes'
    | 'Customers'
    | 'Dynamic Algo'
    | 'Dynamic Rule'
    | 'Segments'
    | 'Life Cycles';
  setAudienceIds: React.Dispatch<React.SetStateAction<string[]>>;
  audienceIds: string[];
  searchAddAudiences: () => void;
  isMappingLoading?: boolean;
  assignedAudienceIds?: string[];
}

export const SearchSelectAudienceDrawer: React.FC<
  SearchSelectAudienceDrawerProps
> = ({
  drawerOpen,
  onClose,
  audienceType,
  setAudienceIds,
  audienceIds,
  searchAddAudiences,
  assignedAudienceIds,
  isMappingLoading = false,
}) => {
  console.log('audienceType', audienceType);
  return (
    <DrawerWrapperNew
      width="auto"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="search-select-audience-drawer">
        {(audienceType === 'Dynamic Algo' ||
          audienceType === 'Dynamic Rule') && (
          <DynamicSegmentsScreen
            onChange={(key: string, val: any) => {
              setAudienceIds(val);
            }}
            showFooter={false}
            fromDetails={true}
            selectedTab={audienceType === 'Dynamic Rule' ? 0 : 1}
            dynamicSegmentIds={audienceIds}
          />
        )}
        {(audienceType === 'Routes' ||
          audienceType === 'Segments' ||
          audienceType === 'Life Cycles') && (
          <GroupsScreen
            customerSegmentIds={audienceIds}
            routeIds={audienceIds}
            lifecycleIds={audienceIds}
            onChange={(key: string, val: any) => {
              setAudienceIds(val);
            }}
            selectedTab={
              audienceType === 'Segments'
                ? 2
                : audienceType === 'Routes'
                  ? 3
                  : 4
            }
            fromCreate={false}
            onClose={onClose}
          />
        )}
      </div>
      <AudienceSearchFooter
        selectedIds={audienceIds}
        setSelectedIds={setAudienceIds}
        searchAddAudiences={searchAddAudiences}
        assignedAudienceIds={assignedAudienceIds ? assignedAudienceIds : []}
        isMappingLoading={isMappingLoading}
        audienceType={audienceType}
      />
    </DrawerWrapperNew>
  );
};
