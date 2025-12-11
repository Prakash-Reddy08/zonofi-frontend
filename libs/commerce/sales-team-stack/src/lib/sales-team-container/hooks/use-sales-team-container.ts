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
  useSalesManReportMutation,
  useUpdateTeamMemberInviteMutation,
} from '@zonofi/seller-rtk-store';
import { debounce } from 'lodash';
import { SalesTeamDetailsList } from '../../add-sales-team-drawer/interface';

interface OpenMemberDrawerProps {
  open: boolean;
  drawer: 'New' | 'Edit';
}

interface TemMemberListState {
  id: string;
  name: string;
  email: string;
  roletitle: string;
  mobile: string;
  employeeCode: string;
  plannedMeeting: string;
  acheivedMeeting: string;
  TotalSales: string;
  beatPlanning: number;
  isActive: boolean;
  beatPlansCount: number;
  lastUpdateDate: string;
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

  const [teamMemberList, setTeamMemberList] = useState<TemMemberListState[]>(
    []
  );
  const [addSalesTeamDetails, setAddSalesTeamDetails] =
    useState<SalesTeamDetailsList>({
      name: '',
      mobile: '',
      email: '',
      code: '',
      role: '',
      type: '',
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
  const [teamMemberIdsList, setTeamMemberIdsList] = useState<string[]>([]);

  const [fetchTeamMembers, fetchTeamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();

  const [updateTeamMemberAccess, updateTeamMemberAccessResponse] =
    useUpdateTeamMemberInviteMutation();

  const [fetchSalesManReport, salesManReportResponse] =
    useSalesManReportMutation();

  const [deleteTeamMember, deleteTeamMemberResponse] =
    useDeleteTeamMemberMutation();

  const [selectedFilter, setSelectedFilter] = React.useState('Last 30 Days');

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
      const updateTeamMemberList = fetchTeamMembersResponse?.data?.data?.map(
        (each) => {
          return {
            id: each?.id ?? '-',
            name: each?.name ?? '-',
            email: each?.email ?? '-',
            roletitle: each?.teamMemberRole?.[0]?.title ?? '-',
            mobile: each?.mobile,
            employeeCode: each?.employeeCode,
            plannedMeeting: '-',
            acheivedMeeting: '-',
            TotalSales: each?.TotalSales ?? '-',
            beatPlanning: Number(each?.beatPlanning) ?? 0,
            isActive: each?.isActive ?? false,
            beatPlansCount: Number(each?.beatPlansCount) ?? 0,
            lastUpdateDate: each?.updatedDate,
          };
        }
      );
      setTeamMemberList(updateTeamMemberList);
      const teamMemberIds = fetchTeamMembersResponse?.data?.data?.map(
        (eachTeamMeber) => eachTeamMeber?.id
      );
      setTeamMemberIdsList(teamMemberIds ?? []);
      if (teamMemberIds) {
        fetchSalesManReport({
          params: {
            sellerWorkspaceId: workspaceId,
          },
          payload: {
            teamMemberId: teamMemberIds,
          },
        });
      }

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

  useEffect(() => {
    if (teamMemberIdsList) {
      fetchSalesManReport({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        payload: {
          teamMemberId: teamMemberIdsList,
          period:
            selectedFilter === 'Last 7 Days'
              ? '7'
              : selectedFilter === 'Last 15 Days'
                ? '15'
                : '30',
        },
      });
    }
  }, [selectedFilter]);

  useEffect(() => {
    if (salesManReportResponse?.isSuccess) {
      setTeamMemberList((prevList) =>
        prevList.map((member) => {
          const matchedReport = salesManReportResponse?.data?.find(
            (report) => report.salesteammemberid === member.id
          );

          return {
            ...member,
            plannedMeeting: matchedReport?.meetings_planned ?? '-',
            acheivedMeeting: matchedReport?.meetings_achieved ?? '-',
            TotalSales: matchedReport?.totalsales ?? member.TotalSales ?? '-',
          };
        })
      );
    }
  }, [salesManReportResponse]);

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
    teamMemberList,
    selectedFilter,
    setSelectedFilter,
  };
};
