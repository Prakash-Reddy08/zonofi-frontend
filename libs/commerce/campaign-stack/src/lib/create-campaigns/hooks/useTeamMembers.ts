import React, { useState, useEffect, useCallback } from 'react';
import { teamMembersConfig } from '../configs/team-member-config';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  CampaignDataProps,
  getActionToastData,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  getPaginationKey,
} from '@zonofi/seller-rtk-store';
import { debounce } from 'lodash';
import { SHARED_SVGS } from '@zonofi/shared';
export interface SalesTeamDetailsList {
  name: string;
  mobile: string;
  email: string;
  code: string;
  role: string;
}

interface OpenMemberDrawerProps {
  open: boolean;
  drawer: 'New' | 'Edit';
}

export enum TeamRole {
  OrderOperator = 'Order Operator',
  OrderManager = 'Order Manager',
  Member = 'Member',
  Admin = 'Admin',
  FinanceManger = 'Finance Manger',
  CatalogueManager = 'Catalogue Manager',
  CRMUser = 'CRM User',
}

export const RoleStyles: Record<TeamRole, React.CSSProperties> = {
  [TeamRole.OrderOperator]: {
    backgroundColor: '#E5F9B3',
  },
  [TeamRole.OrderManager]: {
    backgroundColor: '#CCEFE0',
  },
  [TeamRole.Member]: {
    backgroundColor: '#F7CFC5',
  },
  [TeamRole.Admin]: {
    backgroundColor: '#C2DBFF',
  },
  [TeamRole.FinanceManger]: {
    backgroundColor: '#CEEAF9',
  },
  [TeamRole.CatalogueManager]: {
    backgroundColor: '#E3D0FF',
  },
  [TeamRole.CRMUser]: {
    backgroundColor: '#FFEBC2',
  },
};

export interface TemMemberListState {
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

interface TeamMembersProps {
  onChange: (key: string, val: any) => void;
  campaignData: CampaignDataProps;
}

export const useTeamMembers = (props: TeamMembersProps) => {
  const [openMemberDrawer, setOpenMemberDrawer] =
    useState<OpenMemberDrawerProps>({
      open: false,
      drawer: 'New',
    });
  const pagination = useAppSelector(getPaginationKey);
  const { onChange, campaignData } = props;
  const [pageNo, setPageNo] = useState<number>(1);
  const searchText = useAppSelector(getSearchKey);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(pagination);

  const [teamMemberList, setTeamMemberList] = useState<TemMemberListState[]>(
    []
  );

  const [teamMembers, setTeamMembers] = useState<TemMemberListState[]>([]);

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

  const [selectedTeamMembers, setSelectedTeamMembers] = useState<
    TemMemberListState[]
  >([]);

  const fetchTeamMembersApi = (searchText?: string) => {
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

  const onSearchSelectEnter = () => {
    fetchTeamMembersApi(searchText);
  };
  const handleSearchSelectCancelSearch = () => {
    fetchTeamMembersApi();
  };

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
    }
  }, [fetchTeamMembersResponse]);

  useEffect(() => {
    if (
      campaignData?.draftTeamMemberIds &&
      campaignData?.draftTeamMemberIds?.length > 0
    ) {
    }
  }, [campaignData?.draftTeamMemberIds]);

  const currentPageIds = teamMemberList?.map((x) => x.id) || [];
  const currentPageTeamMembers = teamMemberList;

  const draftCheckboxData = {
    checkboxIcon: (() => {
      if (!campaignData.draftTeamMemberIds?.length) {
        return SHARED_SVGS.CheckBoxDefault;
      }
      const currentPageSelectedCount = currentPageIds.filter((id) =>
        campaignData.draftTeamMemberIds?.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.CheckBoxDefault;
      }
      if (currentPageSelectedCount === currentPageIds.length) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      if (
        currentPageIds.every((id) =>
          campaignData.draftTeamMemberIds?.includes(id)
        )
      ) {
        // Deselect only the products from current page
        const newSelectedIds = campaignData.draftTeamMemberIds?.filter(
          (id) => !currentPageIds.includes(id)
        );
        const newSelectedTeamembers = selectedTeamMembers?.filter(
          (x) => !currentPageIds.includes(x?.id)
        );
        onChange('draftTeamMemberIds', newSelectedIds);
        setSelectedTeamMembers([
          ...selectedTeamMembers,
          ...newSelectedTeamembers,
        ]);
      } else {
        // Add current page products to existing selection
        const newSelectedIds = [
          ...(campaignData.draftTeamMemberIds ?? []),
          ...currentPageIds,
        ];

        const newSelectedTeamMembers = [
          ...(selectedTeamMembers ?? []),
          ...currentPageTeamMembers,
        ];
        setSelectedTeamMembers(newSelectedTeamMembers);
        onChange('draftTeamMemberIds', newSelectedIds);
      }
    },
  };

  const checkboxData = {
    checkboxIcon: (() => {
      if (!campaignData?.teamMemberIds?.length) {
        return SHARED_SVGS.CheckBoxDefault;
      }
      const currentPageSelectedCount = selectedTeamMembers.length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.CheckBoxDefault;
      }
      if (
        currentPageSelectedCount === (campaignData?.teamMemberIds?.length ?? 0)
      ) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const currentPageIds = selectedTeamMembers?.map((x) => x?.id);

      if (
        currentPageIds?.every((id) => campaignData?.teamMemberIds?.includes(id))
      ) {
        onChange('teamMemberIds', []);
      } else {
        onChange('teamMemberIds', campaignData?.teamMemberIds);
      }
    },
  };

  const columns = useReactTableCell(
    teamMembersConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const draftColumns = useReactTableCell(
    teamMembersConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    draftCheckboxData
  );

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
    draftColumns,
    selectedTeamMembers,
    setSelectedTeamMembers,
    teamMembers,
    setTeamMembers,
    onSearchSelectEnter,
    handleSearchSelectCancelSearch,
  };
};
