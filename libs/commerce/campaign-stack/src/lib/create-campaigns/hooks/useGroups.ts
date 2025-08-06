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
  onChange: (key: string, val: any) => void;
  campaignData: CampaignDataProps;
}

export const useGroups = (props: GroupsProps) => {
  const { onChange, campaignData } = props;
  const searchKey = useAppSelector(getSearchKey);
  const { selectedTab } = campaignData;

  const tabs = [
    {
      tabName: 'Dynamic Segments',
      tabIcon: SHARED_SVGS.dynamicSegment,
      tabWidth: 195,
    },
    {
      tabName: 'Segments',
      tabIcon: SHARED_SVGS.SegmentsTabIcon,
      tabWidth: 145,
    },
    {
      tabName: 'Routes',
      tabIcon: SHARED_SVGS.GroupTabIconComponent,
      tabWidth: 110,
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
      customerGroupType: selectedTab === 1 ? 'SEGMENT' : 'ROUTE',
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
    data: filteredFolders ?? (allGroupsResponse?.data?.folders || []),
    isLoading: allGroupsResponse?.isLoading,
    isError: allGroupsResponse?.isError,
  };

  const onKeyEnter = () => {
    filterFolderTree(allGroupsResponse?.data?.folders ?? [], searchKey || '');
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
