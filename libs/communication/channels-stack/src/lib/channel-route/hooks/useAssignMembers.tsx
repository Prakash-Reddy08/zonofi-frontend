import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  customersConfig,
  membersConfig,
} from '../views/members/members-table-columns-config';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DropdownOption,
  MemberRolesDropdown,
} from '../views/members/components/member-roles-dropdown';
import {
  AddChannelMemberRequest,
  CustomerData,
  getSearchKey,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  RemoveChannelMemberRequest,
  TeamMember,
  useAddChannelMemberMutation,
  useAppSelector,
  useChangeChannelMemberRoleMutation,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetCustomerListSearchQuery,
  useLazyGetChannelDetailsQuery,
  useRemoveChannelMemberMutation,
  getAppliedFilters,
  InputItem,
  useLazyGetCustomerListQuery,
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { CustomHeaderProps } from '@zonofi/seller-design-system';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { MemberActionButton } from '../views/members/components/member-action-button';

const memberRoles: DropdownOption[] = [
  { label: 'MEMBER', value: 'MEMBER' },
  { label: 'ADMIN', value: 'ADMIN' },
];

interface UseAssignMembersProps {
  channelId: string;
  selectedTab: number;
  selectedCustomerIds: string[];
  setSelectedCustomerIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedMemberIds: string[];
  setSelectedMemberIds: React.Dispatch<React.SetStateAction<string[]>>;
  refreshChannelData: boolean;
  setRefreshChannelData: React.Dispatch<React.SetStateAction<boolean>>;
}
export const useAssignMembers = ({
  channelId,
  selectedTab,
  selectedCustomerIds,
  setSelectedCustomerIds,
  selectedMemberIds,
  setSelectedMemberIds,
  refreshChannelData,
  setRefreshChannelData,
}: UseAssignMembersProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const user = useAppSelector(getUserData);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [addedMemberIds, setAddedMemberIds] = useState<string[]>([]);

  const [isCustomPagination, setIsCustomPagination] = React.useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [filteredCustomersList, setFilteredCustomersList] = React.useState<
    CustomerData[]
  >([]);
  const [filteredTeamMembers, setFilteredTeamMembers] = useState<TeamMember[]>(
    []
  );
  const [teamMemberIdToRole, setTeamMemberIdToRole] = useState<
    Record<string, TeamMember['role']>
  >({});
  const [pageSize, setPageSize] = React.useState(20);

  //   const [fetchCustomers, customerSearchListRes] = useLazyGetCustomerListQuery();
  const [fetchCustomerSearchList, customerSearchListRes] =
    useLazyGetCustomerListSearchQuery();
  const [getTeamMembersAPI, getTeamMembersAPIResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [addChannelMember] = useAddChannelMemberMutation();
  const [removeChannelMember] = useRemoveChannelMemberMutation();
  const [changeChannelMemberRole] = useChangeChannelMemberRoleMutation();
  const searchTerm = useAppSelector(getSearchKey);
  const [getChannelDetailsAPI, channelDetailsAPIResponse] =
    useLazyGetChannelDetailsQuery();
  const columnConfig = useMemo(() => {
    return selectedTab === 0 ? customersConfig : membersConfig;
  }, [selectedTab]);

  const dataForCheckbox = useMemo(
    () =>
      selectedTab === 0
        ? customerSearchListRes.data?.customers || []
        : filteredTeamMembers || [],
    [customerSearchListRes.data?.customers, filteredTeamMembers, selectedTab]
  );
  const checkboxVariable = useMemo(
    () => (selectedTab === 0 ? selectedCustomerIds : selectedMemberIds),
    [selectedCustomerIds, selectedMemberIds, selectedTab]
  );
  const checkboxSetter = useMemo(
    () => (selectedTab === 0 ? setSelectedCustomerIds : setSelectedMemberIds),
    [selectedTab, setSelectedCustomerIds, setSelectedMemberIds]
  );
  const checkboxData = useMemo(() => {
    return {
      checkboxIcon: !checkboxVariable.length
        ? SHARED_SVGS.DefaultCheckboxNew
        : checkboxVariable.length === dataForCheckbox.length
          ? SHARED_SVGS.CheckedCheckboxNew
          : SHARED_SVGS.NeutralCheckboxNew,
      handleCheckboxClick: () => {
        if (
          checkboxVariable.length ===
          dataForCheckbox.filter((d) => !addedMemberIds.includes(d.id)).length
        ) {
          checkboxSetter([]);
        } else {
          checkboxSetter(
            dataForCheckbox
              .filter((d) => !addedMemberIds.includes(d.id))
              .map((d) => d.id)
          );
        }
      },
      checkboxWidth: '20px',
      checkboxHeight: '20px',
    };
  }, [
    addedMemberIds,
    checkboxSetter,
    checkboxVariable.length,
    dataForCheckbox,
  ]);

  const isLoading = useMemo(
    () =>
      customerSearchListRes.isLoading ||
      customerSearchListRes.isLoading ||
      getTeamMembersAPIResponse.isLoading,
    [
      customerSearchListRes.isLoading,
      customerSearchListRes.isLoading,
      getTeamMembersAPIResponse.isLoading,
    ]
  );
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const pagination: CustomHeaderProps['pagination'] = useMemo(() => {
    return {
      startRecord:
        selectedTab === 0 ? customerSearchListRes?.data?.startRecord || 0 : 0,
      endRecord:
        selectedTab === 0 ? customerSearchListRes?.data?.endRecord || 0 : 0,
      totalRecords:
        selectedTab === 0 ? customerSearchListRes?.data?.totalCount || 0 : 0,
      setPageNo: setPageNo,
      pageNo: pageNo,
      lastPage: Math.ceil(
        (customerSearchListRes?.data?.totalCount ?? 20) / pageSize
      ),
      pageSize: pageSize,
      setPageSize: onSelectPage,
    };
  }, [
    filteredCustomersList?.length,
    customerSearchListRes,
    isCustomPagination,
    pageNo,
    pageSize,
    selectedTab,
  ]);
  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );
  const handleToggleAddMember = useCallback(
    (id: string, add: boolean, type: 'customer' | 'member') => {
      if (add) {
        const payload: AddChannelMemberRequest = {
          channelId: channelDetailsAPIResponse.data?.id || '',
          workspaceId: workspaceId,
          userId: user.id,
          customerIds: [],
          showToast: true,
          members: [],
          inviteId: user.inviteId,
          sellerWorkspaceId:
            selectedPrincipal?.principalWorkspaceId || workspaceId,
        };
        if (type === 'customer') {
          addChannelMember({
            ...payload,
            customerIds: [id],
          });
        } else {
          addChannelMember({
            ...payload,
            members: [{ id, role: 'MEMBER' }],
          });
          setTeamMemberIdToRole((prev) => ({
            ...prev,
            [id]: 'MEMBER',
          }));
        }
        setAddedMemberIds((prev) => [...prev, id]);
      } else {
        const removePayload: RemoveChannelMemberRequest = {
          channelId: channelDetailsAPIResponse.data?.id || '',
          workspaceId: workspaceId,
          userId: user.id,
          customerIds: [],
          memberIds: [],
          showToast: true,
          inviteId: user.inviteId,
          sellerWorkspaceId:
            selectedPrincipal?.principalWorkspaceId || workspaceId,
        };
        if (type === 'customer') {
          removeChannelMember({
            ...removePayload,
            customerIds: [id],
          });
        } else {
          removeChannelMember({
            ...removePayload,
            memberIds: [id],
          });
          setTeamMemberIdToRole((prev) => {
            const { [id]: toRemove, ...rest } = prev;
            return { ...rest };
          });
        }
        setAddedMemberIds((prev) => prev.filter((i) => i !== id));
      }
    },
    [
      addChannelMember,
      channelDetailsAPIResponse,
      removeChannelMember,
      selectedPrincipal?.principalWorkspaceId,
      user.id,
      user.inviteId,
      workspaceId,
    ]
  );
  const getCustomerRowCellDataMap = useCallback(
    (data: CustomerData[]) => {
      return data?.map((customer) => {
        const isChecked = selectedCustomerIds.includes(customer.id);
        const location = Object.values(
          JSON.parse(customer.shippingAddress || '{}') || []
        ).join(' ');
        const isAlreadyAdded = addedMemberIds.includes(customer.id);
        return {
          customerName: {
            companyName: customer.companyName,
            name: `${customer.name} • ${customer.phone}`,
            status: '',
            textOverflowLimit: 100,
            showCheckbox: true,
            isHyperLink: false,
            onClick: () => {},
            checkbox: (
              <div
                onClick={() => {
                  if (isAlreadyAdded) return;
                  if (isChecked) {
                    setSelectedCustomerIds((prev) =>
                      prev.filter((id) => id !== customer.id)
                    );
                  } else {
                    setSelectedCustomerIds((prev) => [...prev, customer.id]);
                  }
                }}
                style={{
                  paddingRight: 20,
                  paddingLeft: 5,
                }}
              >
                <img
                  src={
                    selectedCustomerIds.includes(customer.id)
                      ? SHARED_SVGS.CheckedCheckboxNew
                      : SHARED_SVGS.DefaultCheckboxNew
                  }
                  height={'20px'}
                  width={'20px'}
                />
              </div>
            ),
          },
          location,
          action: (
            <MemberActionButton
              isAdded={isAlreadyAdded}
              disable={isChecked}
              onToggle={(add) =>
                handleToggleAddMember(customer.id, add, 'customer')
              }
            />
          ),
        };
      });
    },
    [
      addedMemberIds,
      handleToggleAddMember,
      selectedCustomerIds,
      setSelectedCustomerIds,
    ]
  );
  const handleChangeMemberRole = useCallback(
    (roleSlug: TeamMember['role'], memberId: string) => {
      const addPayload: AddChannelMemberRequest = {
        channelId,
        workspaceId: workspaceId,
        userId: user.id,
        customerIds: [],
        members: [],
        showToast: false,
        inviteId: user.inviteId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      };

      changeChannelMemberRole({
        ...addPayload,
        members: [{ id: memberId, role: roleSlug as string }],
      });
      setTeamMemberIdToRole((prev) => ({ ...prev, [memberId]: roleSlug }));
    },
    [
      changeChannelMemberRole,
      channelId,
      selectedPrincipal?.principalWorkspaceId,
      user.id,
      user.inviteId,
      workspaceId,
    ]
  );
  const getMemberRowCellDataMap = useCallback(
    (data: TeamMember[]) => {
      return data.map((member) => {
        const isChecked = selectedMemberIds.includes(member.id);
        const isAlreadyAdded = addedMemberIds.includes(member.id);
        const role = teamMemberIdToRole[member.id];
        return {
          name: {
            companyName: member.name,
            name: `${member.role} • ${member.mobile}`,
            status: '',
            textOverflowLimit: 100,
            showCheckbox: true,
            isHyperLink: false,
            onClick: () => {},
            checkbox: (
              <div
                onClick={() => {
                  if (isAlreadyAdded || role) return;
                  if (isChecked) {
                    setSelectedMemberIds((prev) =>
                      prev.filter((id) => id !== member.id)
                    );
                  } else {
                    setSelectedMemberIds((prev) => [...prev, member.id]);
                  }
                }}
                style={{
                  paddingRight: 20,
                  paddingLeft: 5,
                }}
              >
                <CustomSvg
                  svg={
                    isChecked
                      ? SVGS.CheckedComponent
                      : SVGS.DefaultCheckComponent
                  }
                  colors={{}}
                  height={15}
                  width={15}
                />
              </div>
            ),
          },
          status: member.isActive ? 'Active' : 'Inactive',
          role: (
            <MemberRolesDropdown
              options={memberRoles}
              onChange={(option) => {
                handleChangeMemberRole(option.value, member.id);
              }}
              selectedOption={{
                label: role || null,
                value: role || null,
              }}
              disabled={!role}
            />
          ),
          action: (
            <MemberActionButton
              isAdded={
                isAlreadyAdded || teamMemberIdToRole[member.id] !== undefined
              }
              onToggle={(add) => {
                handleToggleAddMember(member.id, add, 'member');
              }}
              disable={isChecked}
            />
          ),
        };
      });
    },
    [
      addedMemberIds,
      handleChangeMemberRole,
      handleToggleAddMember,
      selectedMemberIds,
      setSelectedMemberIds,
      teamMemberIdToRole,
    ]
  );
  const columnsData =
    selectedTab === 0
      ? getCustomerRowCellDataMap(customerSearchListRes.data?.customers || [])
      : getMemberRowCellDataMap(filteredTeamMembers || []);

  const getCustomerData = async (eventType?: string) => {
    let payloadObj: any = {
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: pageNo,
      pageSize: pageSize,
    };

    const selectedCustomers: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters.listInputItem[ListInputItemOptions.customers]?.filter(
          (x) => x.selected
        )) ||
      [];
    const selectedRoutes: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.groups]?.filter(
          (x) => x.selected
        )) ||
      [];
    const selectedDivisions: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
          (x) => x.selected
        )) ||
      [];
    const customerCode =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.customerCode];
    if (customerCode && customerCode?.length > 0) {
      payloadObj = { ...payloadObj, customerCode: customerCode };
    }
    const mobileNumber =
      appliedFilters?.stringInputItem &&
      appliedFilters?.stringInputItem[StringInputItemOptions.mobileNumber];

    const statusCode: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[
          ListInputItemOptions.customerStatus
        ]?.filter((x) => x.selected)) ||
      [];
    let isActive;
    let statusArray: boolean[] = [];
    statusCode?.forEach((x) => {
      if (x.value === 'Unlocked') {
        statusArray = [...statusArray, true];
      } else if (x.value === 'Locked') {
        statusArray = [...statusArray, false];
      }
    });
    const onBoardingStatus: InputItem[] =
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[
          ListInputItemOptions.onboardingStatus
        ]?.filter((x) => x.selected)) ||
      [];
    let onboardingStatus;
    onBoardingStatus?.forEach((x) => {
      if (x.value === 'Not Invited') {
        onboardingStatus = 'N';
      } else if (x.value === 'Invited') {
        onboardingStatus = 'P';
      } else if (x.value === 'Accepted') {
        onboardingStatus = 'A';
      }
    });
    if (statusArray?.length > 0) {
      const regexPattern = new RegExp('true');
      isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
    }

    if (selectedRoutes?.length > 0) {
      payloadObj = {
        ...payloadObj,
        customerGroupIds: selectedRoutes.map((x) => x.id),
      };
    }
    if (selectedCustomers?.length > 0) {
      payloadObj = {
        ...payloadObj,
        inviteIds: selectedCustomers.map((x) => x.id),
      };
    }
    if (selectedDivisions?.length > 0) {
      payloadObj = {
        ...payloadObj,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }

    if (mobileNumber && mobileNumber?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: mobileNumber };
    }
    if (searchTerm && searchTerm?.length > 0) {
      payloadObj = { ...payloadObj, searchKey: searchTerm };
    }
    if (statusArray?.length > 0) {
      payloadObj = { ...payloadObj, isActive };
    }
    if (onboardingStatus) {
      payloadObj = { ...payloadObj, onboardingStatus };
    }
    fetchCustomerSearchList(payloadObj);
  };
  useEffect(() => {
    if (!searchTerm && selectedTab === 1)
      setFilteredTeamMembers(getTeamMembersAPIResponse.data?.data || []);
    if (!searchTerm) return;
    const timeout = setTimeout(() => {
      if (searchTerm) {
        if (selectedTab === 0) {
          getCustomerData('searchTerm');
        } else {
          setFilteredTeamMembers((prev) => {
            return prev.filter((x) =>
              x.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase().replace(' ', ''))
            );
          });
        }
      } else {
        if (selectedTab === 0) {
          getCustomerData();
        }
      }
    }, 200);
    return () => {
      timeout && clearTimeout(timeout);
    };
  }, [
    appliedFilters,
    getTeamMembersAPIResponse,
    pageNo,
    pageSize,
    searchTerm,
    selectedTab,
    workspaceId,
  ]);

  useEffect(() => {
    if (!channelDetailsAPIResponse.isSuccess || !channelDetailsAPIResponse.data)
      return;

    const addedMembers: string[] = [];
    const teamMemberIdToRole: Record<string, TeamMember['role']> = {};
    channelDetailsAPIResponse.data?.customers?.forEach((customer) => {
      addedMembers.push(customer.inviteId);
    });
    channelDetailsAPIResponse.data?.teamMembers?.forEach((member) => {
      addedMembers.push(member.inviteId);
      teamMemberIdToRole[member.inviteId] = member.role;
    });
    setAddedMemberIds(addedMembers);
    setTeamMemberIdToRole(teamMemberIdToRole);
  }, [channelDetailsAPIResponse]);
  useEffect(() => {
    if (!channelId) return;
    getChannelDetailsAPI({
      channelId,
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    });
  }, [channelId, selectedPrincipal?.principalWorkspaceId, workspaceId]);

  useEffect(() => {
    if (refreshChannelData) {
      getChannelDetailsAPI({
        channelId,
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      });
    }
  }, [refreshChannelData]);
  useEffect(() => {
    if (selectedTab === 0 && !searchTerm) {
      getCustomerData();
    } else if (selectedTab === 1) {
      getTeamMembersAPI({
        workspaceId: workspaceId,
        includeInactive: false,
        includePendingInvites: false,
      });
    }
  }, [
    getTeamMembersAPI,
    searchTerm,
    pageNo,
    pageSize,
    selectedTab,
    workspaceId,
    appliedFilters,
  ]);

  return {
    columns,
    pagination,
    columnsData,
    isLoading,
    addedMemberIds,
    searchData: customerSearchListRes.data?.customers || [],
    isSearchDataLoading: customerSearchListRes?.isLoading,
  };
};
