import {
  SegmentActionsFooter,
  SegmentGroup,
} from '@zonofi/seller-design-system';
import {
  FolderItem,
  PriceListState,
  getNewCustomerData,
} from '@zonofi/seller-rtk-store';
import { CustomSvg, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DrawerWrapperNew, GetString } from '@zonofi/zo-components';
import React, { useEffect, useState } from 'react';
import './search-select-segments-drawer.scss';
import { Input, InputAdornment } from '@mui/material';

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
  const [filteredFolders, setFilteredFolders] = useState<FolderItem[] | null>(
    null
  );

  const filterFolderTree = (
    nodes: FolderItem[],
    term: string
  ): FolderItem[] => {
    const lower = term.toLowerCase();
    return nodes
      .map((node) => {
        const folderMatches = node.name.toLowerCase().includes(lower);
        const matchedGroups = node.customerGroups.filter((g) =>
          g.name.toLowerCase().includes(lower)
        );
        const childMatches = filterFolderTree(node.subFolders, term);

        if (folderMatches) {
          return node;
        }

        if (matchedGroups.length || childMatches.length) {
          return {
            ...node,
            customerGroups: matchedGroups,
            subFolders: childMatches,
          };
        }
        return null;
      })
      .filter((n): n is FolderItem => n !== null);
  };

  useEffect(() => {
    if (searchText.trim()) {
      setFilteredFolders(filterFolderTree(segmentData?.data ?? [], searchText));
    } else {
      setFilteredFolders(null);
    }
  }, [searchText]);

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
              <Input
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  flex: 1,
                  margin: '13px 16px',
                  width: 'auto',
                  border: '1px solid #D9D9D9',
                  borderRadius: 6,
                }}
                className="primary-font-regular"
                disableUnderline={true}
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                }}
                sx={{ color: '#rgb(36, 43, 53)' }}
                placeholder="Search"
                startAdornment={
                  <InputAdornment
                    position="end"
                    style={{ marginRight: 10, cursor: 'pointer' }}
                  >
                    <img
                      src={SHARED_SVGS.SearchIconNew}
                      style={{ width: 22, height: 22 }}
                    />
                  </InputAdornment>
                }
                endAdornment={
                  searchText?.trim()?.length > 0 ? (
                    <InputAdornment
                      onClick={() => {
                        setSearchText('');
                      }}
                      position="end"
                      style={{ marginRight: 10, cursor: 'pointer' }}
                    >
                      <CustomSvg
                        svg={SHARED_SVGS.CrossIconComponent}
                        colors={{
                          fill: '#DD360C',
                        }}
                        height={14}
                        width={14}
                      />
                    </InputAdornment>
                  ) : null
                }
              />
            ) : (
              <img
                src={SHARED_SVGS.searchIcon}
                style={{ height: 20, width: 20, cursor: 'pointer' }}
                onClick={() => {
                  setSearchActive(true);
                }}
              />
            )}
            <div
              className="create-campaign-drawer-header-coin-close-btn"
              style={{ ...globalStyles.mR14 }}
            >
              <img
                src={SHARED_SVGS.CrossIcon}
                onClick={() => onClose()}
                style={{ width: '16px', height: '16px', cursor: 'pointer' }}
              />
            </div>
          </div>
        </div>

        <div className="drawer-divider" />
        <div className="drawer-body">
          <SegmentGroup
            folders={
              filteredFolders && filteredFolders?.length > 0
                ? filteredFolders
                : segmentData?.data
            }
            selectedChannelIds={priceListData?.segmentIds}
            toggleChecked={(id, select) => {
              if (priceListData?.segmentIds?.includes(id)) {
                onChange(
                  'segmentIds',
                  priceListData?.segmentIds?.filter((x) => x !== id)
                );
              } else {
                onChange('segmentIds', [
                  ...(priceListData?.segmentIds
                    ? priceListData?.segmentIds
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
              onChange('segmentIds', []);
            }}
            primaryBtnAction={searchAddSegments}
            selectedCountText={`${priceListData?.segmentIds?.length} Segments selected`}
            primaryBtnIcon="save"
            primaryBtnText="Save"
            primaryBtnIconType="fontisto"
            iconSize={15}
            hideCloseButton={true}
            selectedSegments={priceListData?.segmentIds?.length}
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
