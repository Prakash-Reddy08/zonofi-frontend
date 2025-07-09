import React, { useState, useEffect, useCallback } from 'react';
import { salesTeamConfig } from '../config/sales-team-config';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  getSearchKey,
  getWorkspaceId,
  TeamMember,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { debounce } from 'lodash';
import { SalesTeamDetailsList } from '../../add-sales-team-drawer/interface';

export const useSalesTeamContainer = () => {
  const [openMemberDrawer, setOpenMemberDrawer] = useState({
    open: false,
    drawer: 'new',
  });
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const searchText = useAppSelector(getSearchKey);
  const [addSalesTeamDetails, setAddSalesTeamDetails] =
    useState<SalesTeamDetailsList>({
      name: '',
      mobile: '',
      email: '',
      code: '',
      role: '',
    });

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchTeamMembers, fetchTeamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();

  const columns = useReactTableCell(
    salesTeamConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const fetchTeamMembersApi = () => {
    fetchTeamMembers({
      sellerWorkspaceId: workspaceId,
      searchKey: searchText,
      page: pageNo,
      pageSize: pageSize,
      includeTeamCustomersMapping: true,
      includePendingInvites: true,
      includeBeatPlanCount: true,
      userType: 'Sales',
    });
  };

  const debounceSearch = useCallback(
    debounce((searchText) => {
      fetchTeamMembersApi();
    }, 1000),
    [searchText]
  );
  useEffect(() => {
    if (searchText !== '') {
      debounceSearch(searchText);
    }

    if (searchText?.length === 0) {
      fetchTeamMembersApi();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchText]);

  useEffect(() => {
    fetchTeamMembersApi();
  }, [pageNo, pageSize]);

  return {
    columns,
    openMemberDrawer,
    setOpenMemberDrawer,
    fetchTeamMembersResponse,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    setAddSalesTeamDetails,
    addSalesTeamDetails,
  };
};
