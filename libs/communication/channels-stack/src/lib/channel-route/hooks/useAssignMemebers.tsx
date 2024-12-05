import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  customersConfig,
  membersConfig,
} from '../views/members/members-table-columns-config';
import React from 'react';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { CustomSvg } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  DropdownOption,
  MemberRolesDropdown,
} from '../views/members/components/member-roles-dropdown';

interface CustomerData {
  id: number;
  companyName: string;
  contact: string;
  representative: string;
  location: string;
}

interface MemberData {
  id: number;
  name: string;
  contact: string;
  job: string;
  role: string;
  status: string;
}
const memberRoles: DropdownOption[] = [
  { label: 'Member', value: 'member' },
  { label: 'Sales Rep', value: 'salesRep' },
  { label: 'Manager', value: 'manager' },
];
export const useAssignMembers = () => {
  const [selectedTab, setSelectedTab] = React.useState(1);
  const tabs = ['Customers', 'Your Team Members'];
  const columnConfig = selectedTab === 0 ? customersConfig : membersConfig;
  const checkboxData = {
    checkboxIcon: SVGS.DefaultCheck,
    handleCheckboxClick: () => {},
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

  const customers: CustomerData[] = [
    {
      id: 1,
      companyName: 'Aditya',
      contact: '7880439843',
      representative: 'Chamnalal Nadela',
      location: 'Malkagiri, Hyderabad, TG - 567380',
    },
    {
      id: 2,
      companyName: 'Aditya',
      contact: '8020297256',
      representative: 'Vinod Yadav',
      location: 'Dadra and Nagar Haveli, Dadra and Nagar Haveli',
    },
    {
      id: 3,
      companyName: 'Aditya',
      contact: '8298509456',
      representative: 'Jaivardhan Shah',
      location: 'Tinsukia, Assam',
    },
    {
      id: 4,
      companyName: 'Aditya',
      contact: '8819239689',
      representative: 'Oppilan Chan',
      location: 'Champhai, Mizoram',
    },
    {
      id: 5,
      companyName: 'Aditya',
      contact: '6701434320',
      representative: 'Kiaan Buddhavarapu',
      location: 'Navsari, Gujarat',
    },
    {
      id: 6,
      companyName: 'Username',
      contact: '8606961789',
      representative: 'Divij Lakkavajjula',
      location: 'Puducherry, Puducherry',
    },
    {
      id: 7,
      companyName: 'Aditya',
      contact: '7887823065',
      representative: 'Nikhil Sethi',
      location: 'Andrott, Lakshadweep',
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
    },
    {
      id: 2,
      name: 'Aditya',
      contact: '8020297256',
      job: 'Finance',
      role: 'member',
      status: 'Active',
    },
    {
      id: 3,
      name: 'Aditya',
      contact: '8298509456',
      job: 'Finance',
      role: 'member',
      status: 'Active',
    },
    {
      id: 4,
      name: 'Aditya',
      contact: '8819239689',
      job: 'Finance',
      role: 'salesrep',
      status: 'Active',
    },
    {
      id: 5,
      name: 'Aditya',
      contact: '6701434320',
      job: 'Finance',
      role: 'member',
      status: 'Active',
    },
    {
      id: 6,
      name: 'Username',
      contact: '8606961789',
      job: 'Finance',
      role: 'member',
      status: 'Active',
    },
    {
      id: 7,
      name: 'Aditya',
      contact: '7887823065',
      job: 'Finance',
      role: 'member',
      status: 'Active',
    },
  ];

  const getCustomerRowCellDataMap = (data: CustomerData[]) => {
    return data.map((customer) => {
      return {
        customerName: {
          companyName: customer.companyName,
          name: `${customer.contact} • ${customer.representative}`,
          status: '',
          textOverflowLimit: 100,
          showCheckbox: true,
          isHyperLink: false,
          checkbox: (
            <TouchableOpacity
              onPress={() => {}}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <CustomSvg
                svg={SVGS.DefaultCheckComponent}
                colors={{}}
                height={15}
                width={15}
              />
            </TouchableOpacity>
          ),
        },
        location: customer.location,
        action: {
          onPress: () => {},
          text: 'Add',
        },
      };
    });
  };
  const getMemberRowCellDataMap = (data: MemberData[]) => {
    return data.map((member) => {
      return {
        name: {
          companyName: member.name,
          name: `${member.job} • ${member.contact}`,
          status: '',
          textOverflowLimit: 100,
          showCheckbox: true,
          isHyperLink: false,
          checkbox: (
            <TouchableOpacity
              onPress={() => {}}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <CustomSvg
                svg={SVGS.DefaultCheckComponent}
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
            selectedOption={{ label: member.role, value: member.role }}
          />
        ),
        action: {
          onPress: () => {},
          text: 'Add',
        },
      };
    });
  };
  const columnsData =
    selectedTab === 0
      ? getCustomerRowCellDataMap(customers)
      : getMemberRowCellDataMap(members);
  return {
    setSelectedTab,
    selectedTab,
    tabs,
    columnsData,
    columns,
  };
};
