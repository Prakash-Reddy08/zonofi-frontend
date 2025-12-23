import React, { useState, useEffect, useCallback } from 'react';
import { teamMembersConfig } from '../configs/team-member-config';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  CampaignDataProps,
  getActionToastData,
  updateActionToastData,
  getSearchKey,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  getPaginationKey,
  UserType,
  DeleteCampaignTeamMemberRequest,
  useDeleteCampaignTeamMemberMutation,
  useGetCampaignTeamMembersMutation,
  useCreateCampaignMutation,
  dispatch,
  MultiToastType,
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
  userType?: UserType;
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
  const [searhSelectPageNo, setSearhSelectPageNo] = useState<number>(1);
  const searchText = useAppSelector(getSearchKey);
  const [startRecord, setStartRecord] = useState(0);
  const [endRecord, setEndRecord] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [searchSelectStartRecord, setSearchSelectStartRecord] = useState(0);
  const [searchSelectEndRecord, setSearchSelectEndRecord] = useState(0);
  const [pageSize, setPageSize] = useState(pagination);
  const [searchSelectPageSize, setSearchSelectPageSize] = useState(20);
  const [createCampaign, createCampaignResponse] = useCreateCampaignMutation();
  const [filteredTeamMember, setFilterdTeamMember] = useState<
    {
      name: string;
      mobile: string;
      id: string;
      type: string;
      role: string;
    }[]
  >([]);
  const [getCampaignTeamMembers, getCampaignTeamMembersResponse] =
    useGetCampaignTeamMembersMutation();
  const [deleteCamapaignTeamMember, deleteCamapaignTeamMemberResponse] =
    useDeleteCampaignTeamMemberMutation();
  const campaignId =
    location?.pathname?.split('/')?.at(-1) === 'campaigns'
      ? (campaignData?.selectedCampaignId ?? '')
      : (location?.pathname?.split('/')?.at(-1) ?? '');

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

  const fetchCampaignTeamMembersApi = (searchText?: string) => {
    getCampaignTeamMembers({
      params: { sellerWorkspaceId: workspaceId },
      body: {
        campaignId: campaignId,
        pageNo: pageNo,
        pageSize: pageSize,
        ...(searchText ? { searchKey: searchText } : {}),
      },
    });
  };

  const fetchTeamMembersApi = (searchText?: string) => {
    fetchTeamMembers({
      sellerWorkspaceId: workspaceId,
      ...(searchText ? { searchKey: searchText } : {}),
      page: searchText ? 1 : searhSelectPageNo,
      pageSize: searchText ? 20 : searchSelectPageSize,
      includeTeamCustomersMapping: true,
      includePendingInvites: true,
      includeBeatPlanCount: true,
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
    if (getCampaignTeamMembersResponse?.isSuccess) {
      setStartRecord(getCampaignTeamMembersResponse?.data?.startRecord);
      setEndRecord(getCampaignTeamMembersResponse?.data?.endRecord);
      setTotalCount(getCampaignTeamMembersResponse?.data?.totalRecords);
    }
  }, [getCampaignTeamMembersResponse]);

  useEffect(() => {
    fetchCampaignTeamMembersApi();
  }, [pageNo, pageSize]);

  useEffect(() => {
    fetchTeamMembersApi();
  }, [searhSelectPageNo, searchSelectPageSize]);

  const onActiveTeamMemberSearch = () => {
    if (searchText) {
      const filteredTeamMembers = campaignTeamMembers?.data?.filter((x: any) =>
        x?.name
          ?.toLowerCase()
          ?.replace(' ', '')
          ?.includes(searchText?.toLowerCase()?.replace(' ', ''))
      );
      setFilterdTeamMember(filteredTeamMembers);
    }
  };

  const handleActiveSearchSelectCancelSearch = () => {
    setFilterdTeamMember([]);
  };
  const editTeamMemberDeletion = (id?: string) => {
    const teamMemberArray = id ? [id] : campaignData?.draftTeamMemberIds;
    const payload: DeleteCampaignTeamMemberRequest = {
      campaignId,
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      body: {
        teamMemberIds: teamMemberArray ?? [],
      },
    };
    deleteCamapaignTeamMember(payload);
  };

  useEffect(() => {
    if (deleteCamapaignTeamMemberResponse?.isSuccess) {
      fetchCampaignTeamMembersApi();
    }
  }, [deleteCamapaignTeamMemberResponse]);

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
            userType: each?.userType as UserType,
            lastUpdateDate: each?.updatedDate,
          };
        }
      );
      setTeamMemberList(updateTeamMemberList);
      setSearchSelectStartRecord(fetchTeamMembersResponse?.data?.startRecord);
      setSearchSelectEndRecord(fetchTeamMembersResponse?.data?.endRecord);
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
        return SHARED_SVGS.UncheckedBox;
      }
      const currentPageSelectedCount = currentPageIds.filter((id) =>
        campaignData.draftTeamMemberIds?.includes(id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.UncheckedBox;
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

        onChange('draftTeamMemberIds', newSelectedIds);
      } else {
        // Add current page products to existing selection
        const newSelectedIds = [
          ...(campaignData.draftTeamMemberIds ?? []),
          ...currentPageIds,
        ];
        onChange('draftTeamMemberIds', newSelectedIds);
      }
    },
  };

  const teamMemberIds = teamMemberList?.map((x) => x?.id) ?? [];

  const checkboxData = {
    checkboxIcon: (() => {
      if (!teamMemberIds?.length) {
        return SHARED_SVGS.UncheckedBox;
      }
      const currentPageSelectedCount = teamMemberIds.length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.UncheckedBox;
      }
      if (
        teamMemberIds?.every((y) =>
          campaignData?.teamMembers?.map((x) => x?.id)?.includes(y)
        )
      ) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }
      return SHARED_SVGS.Neutral;
    })(),
    handleCheckboxClick: () => {
      const ids = teamMemberList?.map((x) => x?.id);
      const currentPageMembers = teamMemberList?.map((x) => ({
        name: x?.name,
        id: x?.id,
      }));
      const newSelectedTeamMembers = selectedTeamMembers?.filter(
        (x) => !currentPageIds.includes(x?.id)
      );

      if (
        ids?.every((id) =>
          campaignData?.teamMembers?.map((x) => x?.id)?.includes(id)
        )
      ) {
        onChange(
          'teamMembers',
          campaignData?.teamMembers?.filter(
            (x) => !teamMemberIds?.includes(x?.id)
          )
        );
        setSelectedTeamMembers([...newSelectedTeamMembers]);
      } else {
        onChange('teamMembers', [
          ...(campaignData?.teamMembers ?? []),
          ...currentPageMembers,
        ]);
        const newSelectedTeamMembers = [
          ...(selectedTeamMembers ?? []),
          ...currentPageTeamMembers,
        ];
        setSelectedTeamMembers(newSelectedTeamMembers);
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

  const finalData =
    searchText && searchText?.length > 0 && filteredTeamMember?.length > 0
      ? filteredTeamMember
      : (getCampaignTeamMembersResponse?.data?.teamMemberDetails ?? []);

  const searchAddTeamMembers = () => {
    const formData = new FormData();
    //@ts-ignore
    formData.append('sendNow', false);
    campaignData?.teamMembers?.map((item) => {
      formData.append(
        'teamMembers[]',
        JSON.stringify({ id: item?.id, name: item?.name })
      );
    });

    formData.append('id', campaignId);

    createCampaign({
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      body: formData,
    });
  };

  useEffect(() => {
    if (createCampaignResponse.isSuccess) {
      fetchCampaignTeamMembersApi();
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `Team Members added to campaign successfully`,
          description: '',
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (createCampaignResponse.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: `failed to add Team Members`,
          description: '',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [createCampaignResponse]);

  const campaignTeamMembers = {
    isLoading: getCampaignTeamMembersResponse?.isLoading,
    data: finalData,
  };

  return {
    columns,
    openMemberDrawer,
    setOpenMemberDrawer,
    fetchTeamMembersResponse,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    searchSelectStartRecord,
    searchSelectEndRecord,
    searchSelectPageSize,
    setSearchSelectPageSize,
    searhSelectPageNo,
    setSearhSelectPageNo,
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
    totalCount,
    campaignTeamMembers,
    teamMemberList,
    draftColumns,
    selectedTeamMembers,
    setSelectedTeamMembers,
    onSearchSelectEnter,
    handleSearchSelectCancelSearch,
    handleActiveSearchSelectCancelSearch,
    onActiveTeamMemberSearch,
    searchText,
    editTeamMemberDeletion,
    searchAddTeamMembers,
  };
};
