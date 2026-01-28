import {
  CampaignDataProps,
  FolderItem,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import _ from 'lodash';

interface GroupsProps {
  selectedTab?: number;
}

export const useGroups = (props: GroupsProps) => {
  const searchKey = useAppSelector(getSearchKey);
  const { selectedTab } = props;
  const tabs = [
    {
      tabName: 'Dynamic Segments',
      // tabIcon: SHARED_SVGS.dynamicSegment,
      tabWidth: 195,
    },
    {
      tabName: 'Algorithm',
      // tabIcon: SHARED_SVGS.AlgorithmIconComponent,
      tabWidth: 148,
    },
    {
      tabName: 'Segments',
      // tabIcon: SHARED_SVGS.SegmentsTabIcon,
      tabWidth: 145,
    },
    {
      tabName: 'Routes',
      // tabIcon: SHARED_SVGS.GroupTabIconComponent,
      tabWidth: 110,
    },
    {
      tabName: 'Life Cycles',
      // tabIcon: SHARED_SVGS.WorkFlowComponent,
      tabWidth: 150,
    },
  ];

  const [getAllGroups, allGroupsResponse] = useLazyGetAllGroupsQuery();

  const [filteredFolders, setFilteredFolders] = useState<FolderItem[] | null>(
    null
  );

  const workspaceId = useAppSelector(getWorkspaceId);

  const fetchAllGroups = () => {
    getAllGroups({
      sellerWorkspaceId: workspaceId,
      customerGroupTypes:
        selectedTab === 2
          ? ['SEGMENT']
          : selectedTab === 3
            ? ['ROUTE']
            : ['CUSTOMER_LIFE_CYCLE'],
    });
  };

  useEffect(() => {
    fetchAllGroups();
  }, [selectedTab]);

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

  const foldersData = {
    data: filteredFolders ?? (allGroupsResponse?.data?.[0]?.folders || []),
    isLoading: allGroupsResponse?.isLoading,
    isError: allGroupsResponse?.isError,
  };

  const onKeyEnter = () => {
    filterFolderTree(
      allGroupsResponse?.data?.[0]?.folders ?? [],
      searchKey || ''
    );
  };

  const onClearSearch = () => {
    setFilteredFolders(null);
  };

  return {
    tabs,
    foldersData,
    onKeyEnter,
    onClearSearch,
    searchKey,
  };
};
