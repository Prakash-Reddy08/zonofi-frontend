import React, { useState, useEffect, useRef } from 'react';
import {
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Skeleton,
} from '@mui/material';

import { GetString } from '@zonofi/zo-components';
import {
  CampaignDataProps,
  CustomerGroupType,
  FolderItem,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  globalStyles,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';

interface GroupsSidebarPanelProps {
  foldersData: {
    data: FolderItem[];
    isLoading: boolean;
    isError: boolean;
  };
  searchText: string;
  groupIds: string[];
  onChange: (key: string, val: any) => void;
  customerSegmentIds?: string[];
  routeIds?: string[];
  lifecycleIds?: string[];
  selectedTab?: number;
}

export const GroupsPanel: React.FC<GroupsSidebarPanelProps> = ({
  foldersData,
  searchText,
  customerSegmentIds,
  routeIds,
  groupIds,
  onChange,
  selectedTab,
  lifecycleIds,
}) => {
  const { data: folders } = foldersData;

  // only first Three are roots
  const segRoot = folders?.find((x) => x?.name === 'Segments');
  const routeRoot = folders?.find((x) => x?.name === 'Routes');
  const LifeCycleRoot = folders?.find((x) => x?.name === 'Customer Life Cycle');

  const roots: Array<{ node: FolderItem; type: CustomerGroupType }> = [];
  if (LifeCycleRoot)
    roots.push({ node: LifeCycleRoot, type: 'CUSTOMER_LIFE_CYCLE' });
  if (segRoot) roots.push({ node: segRoot, type: 'SEGMENT' });
  if (routeRoot) roots.push({ node: routeRoot, type: 'ROUTE' });
  const seeded = useRef(false);
  const hasUpdatedRef = useRef(false);

  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!seeded.current && roots.length) {
      const toExpand = new Set<string>();
      roots.forEach(({ node }) => {
        toExpand.add(node.id);
        node.subFolders.forEach((child) => toExpand.add(child.id));
      });
      setExpanded(toExpand);
      seeded.current = true;
    }
  }, [roots, selectedTab]);

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const items = Array.from({ length: 30 }, (_, index) => `Item ${index + 1}`);

  const renderFolder = (
    folder: FolderItem,
    level: number,
    rootType?: CustomerGroupType,
    isRoot?: boolean
  ) => {
    const isExpanded = expanded.has(folder.id);

    return (
      <div key={folder.id} className={`groups-sidebar__folder level-${level}`}>
        <ListItemButton
          onClick={() => {
            toggle(folder.id);
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 'unset',
            }}
          >
            {(folder?.subFolders?.length > 0 ||
              folder?.customerGroups?.length > 0) &&
              (isExpanded ? (
                <img src={SHARED_SVGS.FolderMaximize} alt="" />
              ) : (
                <img
                  src={SHARED_SVGS.FolderMinimise}
                  style={globalStyles.mR2}
                  alt=""
                />
              ))}
          </ListItemIcon>
          <ListItemIcon
            sx={{
              minWidth: 'unset',
              marginLeft: '12px',
              marginRight: '12px',
            }}
          >
            <img
              src={SHARED_SVGS.FolderIcon}
              style={{
                ...(folder?.subFolders?.length > 0 ||
                folder?.customerGroups?.length > 0
                  ? {}
                  : { marginLeft: 9.8 }),
              }}
              alt=""
            />
          </ListItemIcon>
          <ListItemText
            primary={
              <GetString
                text={
                  rootType && level === 0
                    ? rootType === 'SEGMENT'
                      ? 'Segments'
                      : rootType === 'CUSTOMER_LIFE_CYCLE'
                        ? 'Customer Life Cycle'
                        : 'Routes'
                    : folder.name
                }
                fontStyle={isRoot ? 'semibold' : 'regular'}
              />
            }
          />
        </ListItemButton>

        <Collapse in={isExpanded} timeout="auto" unmountOnExit>
          <List disablePadding>
            {folder.customerGroups.map((cg) => (
              <>
                <ListItem key={cg.id} className="groups-sidebar__route">
                  <img
                    src={
                      groupIds?.includes(cg?.id)
                        ? SVGS.Checked
                        : SVGS.DefaultCheck
                    }
                    style={{
                      width: 18,
                      height: 18,
                      ...globalStyles.mR12,
                      cursor: 'pointer',
                    }}
                    onClick={() => {
                      if (selectedTab === 1) {
                        if (groupIds?.includes(cg?.id)) {
                          const newData = customerSegmentIds?.filter(
                            (x) => x !== cg?.id
                          );
                          onChange('customerSegmentIds', newData);
                        } else {
                          onChange('customerSegmentIds', [
                            ...(customerSegmentIds ?? []),
                            cg?.id,
                          ]);
                        }
                      } else if (selectedTab == 2) {
                        if (groupIds?.includes(cg?.id)) {
                          const newData = routeIds?.filter((x) => x !== cg?.id);
                          onChange('routeIds', newData);
                        } else {
                          onChange('routeIds', [...(routeIds ?? []), cg?.id]);
                        }
                      } else if (selectedTab === 3) {
                        if (groupIds?.includes(cg?.id)) {
                          const newData = lifecycleIds?.filter(
                            (x) => x !== cg?.id
                          );
                          onChange('lifecycleIds', newData);
                        } else {
                          onChange('lifecycleIds', [
                            ...(lifecycleIds ?? []),
                            cg?.id,
                          ]);
                        }
                      }
                    }}
                  />
                  <ListItemIcon
                    sx={{
                      marginRight: '16px',
                      minWidth: 'unset',
                      color: 'inherit',
                    }}
                  >
                    <div className="MuiListItemIcon">{cg?.emojiId}</div>
                  </ListItemIcon>

                  <ListItemText
                    primary={
                      <div
                        style={{
                          ...globalStyles.displayFlex,
                          ...globalStyles.flexRowAlCenter,
                        }}
                      >
                        <GetString text={cg.name} />
                        {cg?.isAutomatic && (
                          <CustomSvg
                            svg={SHARED_SVGS.AutomaticComponent}
                            colors={{
                              fill: '#B57900',
                            }}
                            height={14}
                            width={14}
                            style={{ ...globalStyles.mL4 }}
                          />
                        )}
                      </div>
                    }
                    secondary={
                      <GetString
                        text={`Customers: ${cg.customerCount}`}
                        fontStyle="regular"
                        fontSize="12px"
                        fontColor="#8c8c8c"
                      />
                    }
                  />
                </ListItem>
              </>
            ))}

            {folder.subFolders.map((sub) =>
              renderFolder(sub, level + 1, rootType)
            )}
          </List>
        </Collapse>
      </div>
    );
  };

  return (
    <div className="groups-sidebar-panel" style={{ overflow: 'scroll' }}>
      {foldersData?.isLoading ? (
        items.map((item, index) => {
          return (
            <Skeleton
              sx={{ height: '16px', ...globalStyles.m4 }}
              animation="wave"
              key={index}
            />
          );
        })
      ) : foldersData?.data?.length === 0 ? (
        searchText?.replace(' ', '')?.length > 0 ? (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoSearchResultsImage}
            heading={'No Search Results Found'}
            text="We couldn’t find any channel matching your search. Try a different keyword."
            textContainerStyles={{
              width: '250px',
            }}
          />
        ) : (
          <EmptyViewNew
            imageUrl={SHARED_PNGS.NoChannelsImage}
            heading={'No Groups Available'}
            text="No Groups available. Groups help you manage business communication through WhatsApp or other platforms"
            textContainerStyles={{
              width: '230px',
            }}
          />
        )
      ) : (
        <>
          <List
            disablePadding
            sx={{
              overflowY: 'scroll',
            }}
          >
            {roots.map((r) => renderFolder(r.node, 0, r.type, true))}
          </List>
        </>
      )}
    </div>
  );
};
