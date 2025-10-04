import {
  SegmentActionsFooter,
  SegmentGroup,
} from '@zonofi/seller-design-system';
import {
  FolderItem,
  PriceListState,
  getNewCustomerData,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DrawerWrapperNew, GetString } from '@zonofi/zo-components';
import React, { useState } from 'react';
import './search-select-segments-drawer.scss';

interface SearchSelectSegmentDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  segmentData: {
    data: FolderItem[];
    isLoading: boolean;
    isError: boolean;
  };
  onChange: (key: string, val: any) => void;
  searchAddSegments: () => void;
  priceListData: PriceListState;
  isMappingLoading: boolean;
}

export const SarchSelectSegmentDrawer: React.FC<
  SearchSelectSegmentDrawerProps
> = ({
  drawerOpen,
  onClose,
  segmentData,
  onChange,
  searchAddSegments,
  priceListData,
  isMappingLoading,
}) => {
  const [searchAcive, setSearchActive] = useState(false);
  const [searchText, setSearchText] = useState('');

  return (
    <DrawerWrapperNew
      width="auto"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="search-select-segment-drawer">
        <div
          style={{
            height: 60,
            padding: '12px 16px',
            backgroundColor: '#fff',
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
          }}
        >
          <GetString
            text={'Search and Select Segments & Lifecycles'}
            fontSize="16px"
            fontStyle="semibold"
          />

          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            {searchAcive ? (
              <div className="customers-segments-routes-search-input-container">
                <img
                  src={SHARED_SVGS.searchIcon}
                  style={{ height: 20, width: 20, cursor: 'pointer' }}
                />
                <input
                  type="text"
                  className="search-input"
                  placeholder={'Search by name'}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </div>
            ) : (
              <img
                src={SHARED_SVGS.searchIcon}
                style={{ height: 20, width: 20, cursor: 'pointer' }}
                onClick={() => {
                  setSearchActive(true);
                }}
              />
            )}
          </div>

          <div
            className="create-campaign-drawer-header-coin-close-btn"
            style={{ ...globalStyles.mR14 }}
          >
            <SHARED_SVGS.CloseCross
              onClick={() => onClose()}
              style={{ width: '16px', height: '16px', cursor: 'pointer' }}
            />
          </div>
        </div>

        <div className="drawer-divider" />
        <div className="drawer-body">
          <SegmentGroup
            folders={segmentData?.data}
            selectedChannelIds={priceListData?.draftSegmentIds}
            toggleChecked={(id, select) => {
              if (priceListData?.draftSegmentIds?.includes(id)) {
                onChange(
                  'draftSegmentIds',
                  priceListData?.draftSegmentIds?.filter((x) => x !== id)
                );
              } else {
                onChange('draftSegmentIds', [
                  ...(priceListData?.draftSegmentIds
                    ? priceListData?.draftSegmentIds
                    : []),
                  id,
                ]);
              }
            }}
          />
        </div>
        <div className="drawer-footer">
          <SegmentActionsFooter
            onClearSelection={() => {
              onChange('draftSegmentIds', []);
            }}
            primaryBtnAction={searchAddSegments}
            selectedCountText={`${priceListData?.draftSegmentIds?.length} Customer Segments & Lifecycles selected`}
            primaryBtnIcon="save"
            primaryBtnText="Save"
            primaryBtnIconType="fontisto"
            iconSize={15}
            hideCloseButton={true}
            selectedSegments={priceListData?.draftSegmentIds?.length}
            isLoading={isMappingLoading}
            primaryBtnStyles={{
              width: '120px',
              height: '44px',
            }}
            bgColor={'#102a43'}
          />
        </div>
      </div>
    </DrawerWrapperNew>
  );
};
