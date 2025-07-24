import React, { useState, useEffect, useCallback } from 'react';
import { salesTeamConfig } from '../config/sales-team-config';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  getActionToastData,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useDeleteTeamMemberMutation,
  useLazyGetChannelMembersSentInviteQuery,
  useUpdateTeamMemberInviteMutation,
} from '@zonofi/seller-rtk-store';
import { debounce } from 'lodash';
import { SalesTeamDetailsList } from '../../add-sales-team-drawer/interface';

interface OpenMemberDrawerProps {
  open: boolean;
  drawer: 'New' | 'Edit';
}

export const useSalesTeamContainer = () => {
  const [openMemberDrawer, setOpenMemberDrawer] = useState(<
    OpenMemberDrawerProps
  >{
    open: false,
    drawer: 'New',
  });
  const [pageNo, setPageNo] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(20);
  const searchText = useAppSelector(getSearchKey);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);

  const [addSalesTeamDetails, setAddSalesTeamDetails] =
    useState<SalesTeamDetailsList>({
      name: '',
      mobile: '',
      email: '',
      code: '',
      role: '',
    });
  const [popup, setPopup] = useState(false);
  const [warningModal, setWarningModal] = useState({
    open: false,
    heading: '',
    description: '',
    onClick: () => {},
    varient: '',
  });
  const [selectedId, setSelectedId] = useState('');
  const actionToastData = useAppSelector(getActionToastData);

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchTeamMembers, fetchTeamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();

  const [updateTeamMemberAccess, updateTeamMemberAccessResponse] =
    useUpdateTeamMemberInviteMutation();

  const [deleteTeamMember, deleteTeamMemberResponse] =
    useDeleteTeamMemberMutation();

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
      ...(searchText ? { searchKey: searchText } : {}),
      page: searchText ? 1 : pageNo,
      pageSize: searchText ? 20 : pageSize,
      includeTeamCustomersMapping: true,
      includePendingInvites: true,
      includeBeatPlanCount: true,
      userType: ['Sales'],
      includeInactive: true,
    });
  };

  const updateTeamMemberAccessFn = (
    empCode: string,
    isActive: boolean,
    action: string = 'update'
  ) => {
    if (action === 'delete') {
      deleteTeamMember({
        teamId: empCode,
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    } else {
      updateTeamMemberAccess({
        workspaceId: workspaceId,
        teamMemberDetails: {
          employeeCode: empCode,
        },
        ...(action === 'update' && { isActive: !isActive }),
        ...(action !== 'update' && { isArchive: true }),
      });
    }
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

  useEffect(() => {
    if (fetchTeamMembersResponse?.isSuccess) {
      const {
        page = 0,
        pageSize = 0,
        totalRecords = 0,
      } = fetchTeamMembersResponse.data || {};

      const startRecordCal = page
        ? page > 1
          ? (page - 1) * pageSize + 1
          : 1
        : 0;

      const endRecordCal = Math.min(page * pageSize, totalRecords);
      setStartRecord(startRecordCal);
      setEndRecord(endRecordCal);
    }
  }, [fetchTeamMembersResponse]);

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
    updateTeamMemberAccessFn,
    actionToastData,
    fetchTeamMembersApi,
    setWarningModal,
    warningModal,
    popup,
    setPopup,
    selectedId,
    setSelectedId,
    startRecord,
    endRecord,
  };
};
