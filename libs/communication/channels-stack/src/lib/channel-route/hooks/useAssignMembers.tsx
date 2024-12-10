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
  CustomerData,
  getWorkspaceId,
  TeamMember,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { CustomHeaderProps } from '@zonofi/seller-design-system';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { CustomSvg } from '@zonofi/shared';
import { MemberActionButton } from '../views/members/components/member-action-button';

const memberRoles: DropdownOption[] = [
  { label: 'MEMBER', value: 'MEMBER' },
  { label: 'ADMIN', value: 'ADMIN' },
];

interface UseAssignMembersProps {
  selectedTab: number;
  selectedCustomerIds: string[];
  setSelectedCustomerIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedMemberIds: string[];
  setSelectedMemberIds: React.Dispatch<React.SetStateAction<string[]>>;
}
export const useAssignMembers = ({
  selectedTab,
  selectedCustomerIds,
  setSelectedCustomerIds,
  selectedMemberIds,
  setSelectedMemberIds,
}: UseAssignMembersProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [isCustomPagination, setIsCustomPagination] = React.useState(false);
  const [pageNo, setPageNo] = useState(1);
  const [filteredCustomersList, setFilteredCustomersList] = React.useState<
    CustomerData[]
  >([]);
  const [pageSize, setPageSize] = React.useState(20);

  const [getCustomersListAPI, getCustomersListAPIResponse] =
    useLazyGetCustomerListQuery();
  const [getTeamMembersAPI, getTeamMembersAPIResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const columnConfig = useMemo(() => {
    return selectedTab === 0 ? customersConfig : membersConfig;
  }, [selectedTab]);

  const dataForCheckbox = useMemo(
    () =>
      selectedTab === 0
        ? getCustomersListAPIResponse.data?.customers || []
        : getTeamMembersAPIResponse.data || [],
    [
      getCustomersListAPIResponse.data?.customers,
      getTeamMembersAPIResponse.data,
      selectedTab,
    ]
  );
  const checkboxVariable = useMemo(
    () => (selectedTab === 0 ? selectedCustomerIds : selectedMemberIds),
    [selectedCustomerIds, selectedMemberIds, selectedTab]
  );
  const checkboxSetter = useMemo(
    () => (selectedTab === 0 ? setSelectedCustomerIds : setSelectedMemberIds),
    [selectedTab]
  );
  const checkboxData = useMemo(() => {
    return {
      checkboxIcon: !checkboxVariable.length
        ? SVGS.DefaultCheck
        : checkboxVariable.length === dataForCheckbox.length
        ? SVGS.Checked
        : SVGS.Neutral,
      handleCheckboxClick: () => {
        // if (
        //   checkboxVariable.length ===
        //   dataForCheckbox.filter((d) => !d.isAdded).length
        // ) {
        //   checkboxSetter([]);
        // } else {
        //   checkboxSetter(
        //     dataForCheckbox.filter((d) => typeof !d.isAdded).map((d) => d.id)
        //   );
        // }
      },
    };
  }, [checkboxVariable.length, dataForCheckbox]);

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

  const getCustomerRowCellDataMap = useCallback(
    (data: CustomerData[]) => {
      return data?.map((customer) => {
        const isChecked = selectedCustomerIds.includes(customer.id);
        const location = Object.values(
          JSON.parse(customer.shippingAddress || '{}') || []
        ).join(' ');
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
              <TouchableOpacity
                onPress={() => {
                  //   if (customer.isAdded) return;
                  if (isChecked) {
                    setSelectedCustomerIds((prev) =>
                      prev.filter((id) => id !== customer.id)
                    );
                  } else {
                    setSelectedCustomerIds((prev) => [...prev, customer.id]);
                  }
                }}
                disabled={false}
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
              </TouchableOpacity>
            ),
          },
          location,
          action: (
            <MemberActionButton
              isAdded={false}
              disable={isChecked}
              onToggle={() => {}}
            />
          ),
        };
      });
    },
    [selectedCustomerIds, setSelectedCustomerIds]
  );
  const getMemberRowCellDataMap = useCallback(
    (data: TeamMember[]) => {
      return data.map((member) => {
        const isChecked = selectedMemberIds.includes(member.id);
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
              <TouchableOpacity
                onPress={() => {
                  //   if (member.isAdded) return;
                  if (isChecked) {
                    setSelectedMemberIds((prev) =>
                      prev.filter((id) => id !== member.id)
                    );
                  } else {
                    setSelectedMemberIds((prev) => [...prev, member.id]);
                  }
                }}
                disabled={false}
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
              </TouchableOpacity>
            ),
          },
          status: member.isActive ? 'Active' : 'Inactive',
          role: (
            <MemberRolesDropdown
              options={memberRoles}
              onChange={() => {}}
              selectedOption={{
                label: member?.role || null,
                value: member.role || null,
              }}
            />
          ),
          action: (
            <MemberActionButton
              isAdded={false}
              onToggle={() => {}}
              disable={isChecked}
            />
          ),
        };
      });
    },
    [selectedMemberIds, setSelectedMemberIds]
  );

  const columnsData =
    selectedTab === 0
      ? getCustomerRowCellDataMap(
          getCustomersListAPIResponse.data?.customers || []
        )
      : getMemberRowCellDataMap(getTeamMembersAPIResponse.data || []);
  useEffect(() => {
    if (selectedTab === 0) {
      getCustomersListAPI({
        workspaceId,
        pageNo,
        pageSize,
      });
    } else {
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
  };
};
