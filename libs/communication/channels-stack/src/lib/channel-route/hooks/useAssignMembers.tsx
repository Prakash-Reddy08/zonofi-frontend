import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  customersConfig,
  membersConfig,
} from '../views/members/members-table-columns-config';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { CustomSvg } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  DropdownOption,
  MemberRolesDropdown,
} from '../views/members/components/member-roles-dropdown';
import { MemberActionButton } from '../views/members/components/member-action-button';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';

interface CustomerData {
  id: number;
  companyName: string;
  contact: string;
  representative: string;
  location: string;
  isAdded: boolean;
}

interface MemberData {
  id: number;
  name: string;
  contact: string;
  job: string;
  role?: string;
  isAdded: boolean;
  status: string;
}
const memberRoles: DropdownOption[] = [
  { label: 'Member', value: 'member' },
  { label: 'Sales Rep', value: 'salesRep' },
  { label: 'Manager', value: 'manager' },
];
const customers: CustomerData[] = [
  {
    id: 1,
    companyName: 'Aditya',
    contact: '7880439843',
    representative: 'Chamnalal Nadela',
    location: 'Malkagiri, Hyderabad, TG - 567380',
    isAdded: false,
  },
  {
    id: 2,
    companyName: 'Aditya',
    contact: '8020297256',
    representative: 'Vinod Yadav',
    location: 'Dadra and Nagar Haveli, Dadra and Nagar Haveli',
    isAdded: false,
  },
  {
    id: 3,
    companyName: 'Aditya',
    contact: '8298509456',
    representative: 'Jaivardhan Shah',
    location: 'Tinsukia, Assam',
    isAdded: true,
  },
  {
    id: 4,
    companyName: 'Aditya',
    contact: '8819239689',
    representative: 'Oppilan Chan',
    location: 'Champhai, Mizoram',
    isAdded: true,
  },
  {
    id: 5,
    companyName: 'Aditya',
    contact: '6701434320',
    representative: 'Kiaan Buddhavarapu',
    location: 'Navsari, Gujarat',
    isAdded: true,
  },
  {
    id: 6,
    companyName: 'Username',
    contact: '8606961789',
    representative: 'Divij Lakkavajjula',
    location: 'Puducherry, Puducherry',
    isAdded: false,
  },
  {
    id: 7,
    companyName: 'Aditya',
    contact: '7887823065',
    representative: 'Nikhil Sethi',
    location: 'Andrott, Lakshadweep',
    isAdded: true,
  },
];

const members: MemberData[] = [
  {
    id: 1,
    name: 'Aditya',
    contact: '7880439843',
    job: 'Finance',
    role: 'member',
    status: 'Active',
    isAdded: false,
  },
  {
    id: 2,
    name: 'Aditya',
    contact: '8020297256',
    job: 'Finance',
    role: 'member',
    status: 'Active',
    isAdded: false,
  },
  {
    id: 3,
    name: 'Aditya',
    contact: '8298509456',
    job: 'Finance',
    role: 'member',
    status: 'Active',
    isAdded: false,
  },
  {
    id: 4,
    name: 'Aditya',
    contact: '8819239689',
    job: 'Finance',
    role: 'salesrep',
    status: 'Active',
    isAdded: true,
  },
  {
    id: 5,
    name: 'Aditya',
    contact: '6701434320',
    job: 'Finance',
    role: 'member',
    status: 'Active',
    isAdded: true,
  },
  {
    id: 6,
    name: 'Username',
    contact: '8606961789',
    job: 'Finance',
    status: 'Active',
    isAdded: false,
  },
  {
    id: 7,
    name: 'Aditya',
    contact: '7887823065',
    job: 'Finance',
    role: 'member',
    status: 'Active',
    isAdded: false,
  },
];
export const useAssignMembers = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [selectedTab, setSelectedTab] = React.useState(0);
  const tabs = ['Customers', 'Your Team Members'];
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<number[]>([]);
  const [selectedMemberIds, setSelectedMemberIds] = useState<number[]>([]);

  const [getCustomersListAPI, getCustomersListAPIResponse] =
    useLazyGetCustomerListQuery();

  const columnConfig = useMemo(() => {
    return selectedTab === 0 ? customersConfig : membersConfig;
  }, [selectedTab, customersConfig, membersConfig]);

  const dataForCheckbox = selectedTab === 0 ? customers : members;
  const checkboxVariable =
    selectedTab === 0 ? selectedCustomerIds : selectedMemberIds;
  const checkboxSetter =
    selectedTab === 0 ? setSelectedCustomerIds : setSelectedMemberIds;
  const checkboxData = {
    checkboxIcon: !checkboxVariable.length
      ? SVGS.DefaultCheck
      : checkboxVariable.length === customers.length
      ? SVGS.Checked
      : SVGS.Neutral,
    handleCheckboxClick: () => {
      if (
        checkboxVariable.length ===
        dataForCheckbox.filter((d) => !d.isAdded).length
      ) {
        checkboxSetter([]);
      } else {
        checkboxSetter(
          dataForCheckbox.filter((d) => !d.isAdded).map((d) => d.id)
        );
      }
    },
  };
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
      return data.map((customer) => {
        const isChecked = selectedCustomerIds.includes(customer.id);
        return {
          customerName: {
            companyName: customer.companyName,
            name: `${customer.contact} • ${customer.representative}`,
            status: '',
            textOverflowLimit: 100,
            showCheckbox: true,
            isHyperLink: false,
            onClick: () => {},
            checkbox: (
              <TouchableOpacity
                onPress={() => {
                  if (customer.isAdded) return;
                  if (isChecked) {
                    setSelectedCustomerIds((prev) =>
                      prev.filter((id) => id !== customer.id)
                    );
                  } else {
                    setSelectedCustomerIds((prev) => [...prev, customer.id]);
                  }
                }}
                disabled={customer.isAdded}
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
          location: customer.location,
          action: (
            <MemberActionButton
              isAdded={customer.isAdded}
              disable={isChecked}
              onToggle={() => {}}
            />
          ),
        };
      });
    },
    [selectedCustomerIds]
  );
  const getMemberRowCellDataMap = useCallback(
    (data: MemberData[]) => {
      return data.map((member) => {
        const isChecked = selectedMemberIds.includes(member.id);
        return {
          name: {
            companyName: member.name,
            name: `${member.job} • ${member.contact}`,
            status: '',
            textOverflowLimit: 100,
            showCheckbox: true,
            isHyperLink: false,
            onClick: () => {},
            checkbox: (
              <TouchableOpacity
                onPress={() => {
                  if (member.isAdded) return;
                  if (isChecked) {
                    setSelectedMemberIds((prev) =>
                      prev.filter((id) => id !== member.id)
                    );
                  } else {
                    setSelectedMemberIds((prev) => [...prev, member.id]);
                  }
                }}
                disabled={member.isAdded}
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
          status: member.status,
          role: (
            <MemberRolesDropdown
              options={memberRoles}
              onChange={() => {}}
              selectedOption={
                member.role
                  ? { label: member?.role, value: member.role }
                  : undefined
              }
            />
          ),
          action: (
            <MemberActionButton
              isAdded={member.isAdded}
              onToggle={() => {}}
              disable={isChecked}
            />
          ),
        };
      });
    },
    [selectedMemberIds]
  );
  const columnsData =
    selectedTab === 0
      ? getCustomerRowCellDataMap(customers)
      : getMemberRowCellDataMap(members);

  useEffect(() => {
    getCustomersListAPI({
      workspaceId: workspaceId,
      pageNo: 1,
      pageSize: 20,
    });
  }, []);

  useEffect(() => {
    if (getCustomersListAPIResponse?.isSuccess) {
      console.log('getCustomersListAPIResponse: ', getCustomersListAPIResponse);
    }
    if (getCustomersListAPIResponse?.isError) {
    }
  }, [getCustomersListAPIResponse]);

  return {
    setSelectedTab,
    selectedTab,
    tabs,
    columnsData,
    columns,
  };
};
