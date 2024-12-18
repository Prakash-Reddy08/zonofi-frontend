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
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { CustomHeaderProps } from '@zonofi/seller-design-system';
import { CustomSvg } from '@zonofi/shared';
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

  const [getCustomersListAPI, getCustomersListAPIResponse] =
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
        ? getCustomersListAPIResponse.data?.customers || []
        : filteredTeamMembers || [],
    [
      getCustomersListAPIResponse.data?.customers,
      filteredTeamMembers,
      selectedTab,
    ]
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
        ? SVGS.DefaultCheck
        : checkboxVariable.length === dataForCheckbox.length
        ? SVGS.Checked
        : SVGS.Neutral,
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
    };
  }, [
    addedMemberIds,
    checkboxSetter,
    checkboxVariable.length,
    dataForCheckbox,
  ]);

  const isLoading = useMemo(
    () =>
      getCustomersListAPIResponse.isLoading ||
      getTeamMembersAPIResponse.isLoading,
    [getCustomersListAPIResponse.isLoading, getTeamMembersAPIResponse.isLoading]
  );
  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const pagination: CustomHeaderProps['pagination'] = useMemo(() => {
    return {
      startRecord: isCustomPagination
        ? 1
        : selectedTab === 0
        ? getCustomersListAPIResponse?.data?.startRecord || 0
        : 0,
      endRecord: isCustomPagination
        ? filteredCustomersList?.length
        : selectedTab === 0
        ? getCustomersListAPIResponse?.data?.endRecord || 0
        : 0,
      totalRecords: isCustomPagination
        ? filteredCustomersList?.length
        : selectedTab === 0
        ? getCustomersListAPIResponse?.data?.totalCount || 0
        : 0,
      setPageNo: setPageNo,
      pageNo: pageNo,
      lastPage: Math.ceil(
        (getCustomersListAPIResponse?.data?.totalCount ?? 20) / pageSize
      ),
      pageSize: pageSize,
      setPageSize: onSelectPage,
    };
  }, [
    filteredCustomersList?.length,
    getCustomersListAPIResponse?.data?.endRecord,
    getCustomersListAPIResponse?.data?.startRecord,
    getCustomersListAPIResponse?.data?.totalCount,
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
                <CustomSvg
                  svg={
                    selectedCustomerIds.includes(customer.id)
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

  const fetchCustomerList = useCallback(
    (searchTerm: string) => {
      if (searchTerm.length > 1) {
        getCustomersListAPI({
          workspaceId,
          searchKey: searchTerm,
        });
      }
    },
    [getCustomersListAPI, workspaceId]
  );
  const columnsData =
    selectedTab === 0
      ? getCustomerRowCellDataMap(
          getCustomersListAPIResponse.data?.customers || []
        )
      : getMemberRowCellDataMap(filteredTeamMembers || []);

  useEffect(() => {
    if (!searchTerm && selectedTab === 1)
      setFilteredTeamMembers(getTeamMembersAPIResponse.data || []);
    if (!searchTerm) return;
    const timeout = setTimeout(() => {
      if (searchTerm) {
        if (selectedTab === 0) {
          fetchCustomerList(searchTerm);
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
          getCustomersListAPI({
            workspaceId,
            pageNo,
            pageSize,
          });
        }
      }
    }, 200);
    return () => {
      timeout && clearTimeout(timeout);
    };
  }, [
    fetchCustomerList,
    getCustomersListAPI,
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
    if (selectedTab === 0) {
      getCustomersListAPI({
        workspaceId,
        pageNo,
        pageSize,
      });
    } else if (selectedTab === 1) {
      getTeamMembersAPI({
        workspaceId: workspaceId,
        includeInactive: false,
        includePendingInvites: false,
      });
    }
  }, [
    getCustomersListAPI,
    getTeamMembersAPI,
    pageNo,
    pageSize,
    selectedTab,
    workspaceId,
  ]);

  return {
    columns,
    pagination,
    columnsData,
    isLoading,
    addedMemberIds,
  };
};
