import React, { useEffect, useState, useMemo } from 'react';
import { ActivityTab } from '../tabs/activity';
import { Details } from '../tabs/details';
import { RolesAndAccess } from '../tabs/roles-and-access';
import {
  Division,
  GetTeamMemberDetailResponse,
  getWorkspace,
  useAppSelector,
  useLazyGetTeamMemberDetailQuery,
  UserRole,
  visitCfas,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';

export interface SalesManData {
  id: string;
  name: string;
  email: string;
  mobile: string;
  cityName: string;
  address: string;
  employeeCode: string;
  profilePic: string;
  inviteStatus: string;
  inviteType: string;
  isActive: boolean;
  isArchive: boolean;
  userType: string;
  userRole: UserRole[];
  divisions: Division[];
  cfas: visitCfas[];
}

const salesManInitialState: SalesManData = {
  id: '',
  name: '',
  email: '',
  mobile: '',
  cityName: '',
  address: '',
  employeeCode: '',
  profilePic: '',
  inviteStatus: '',
  inviteType: '',
  isActive: false,
  isArchive: false,
  userType: '',
  userRole: [
    {
      inviteId: '',
      slug: '',
      roleId: '',
      invitedUserId: '',
      title: '',
    },
  ],
  divisions: [
    {
      id: '',
      name: '',
      code: '',
    },
  ],
  cfas: [],
};

export const useSaleManagementTabs = () => {
  const [salesManData, setSalesManData] =
    useState<SalesManData>(salesManInitialState);
  const workspace = useAppSelector(getWorkspace);
  const [params] = useSearchParams();
  const [selectedTab, setSelectedTab] = useState<string>('Details');
  const [teamMemberData, setTeamMemberData] =
    useState<GetTeamMemberDetailResponse>();
  const [getTeamMemberDetail, teamMemberDetailsResponse] =
    useLazyGetTeamMemberDetailQuery();

  const tabs = useMemo(() => {
    const temp = ['Details', 'Activity', 'Roles and Access'];

    return teamMemberDetailsResponse?.data?.userType === 'Sales'
      ? temp
      : temp.filter((tab) => tab !== 'Activity');
  }, [teamMemberDetailsResponse]);

  const getSelectedTabView = () => {
    switch (selectedTab) {
      case 'Roles and Access':
        return <RolesAndAccess salesManData={salesManData} />;
      case 'Activity':
        return <ActivityTab />;
      case 'Details': // intentional fall back for default case
      default:
        return <Details salesManData={salesManData} />;
    }
  };

  const getStatus = () => {
    switch (salesManData.inviteStatus) {
      case 'P':
        return {
          text: 'Pending',
          bgColor: '#fdf3ec',
          fontColor: '#F08943',
        };
      default:
        return {
          text: 'Active',
          bgColor: '#4F9E521A',
          fontColor: '#4F9E52',
        };
    }
  };

  const onChange = (key: string, val: any) => {
    setSalesManData((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  useEffect(() => {
    getTeamMemberDetail({
      teamMemberId: params?.get('id'),
      sellerWorkspaceId: workspace.id,
    });
  }, []);
  useEffect(() => {
    if (
      !teamMemberDetailsResponse.isFetching &&
      teamMemberDetailsResponse.isSuccess
    ) {
      setTeamMemberData(teamMemberDetailsResponse?.data);
      const data = teamMemberDetailsResponse.data;
      for (const key in data) {
        if (Object.keys(salesManData).includes(key)) {
          onChange(key, data[key]);
        }
      }
      // console.log('salesManData', salesManData);
    }
  }, [teamMemberDetailsResponse]);
  return {
    tabs,
    selectedTab,
    teamMemberData,
    salesManData,
    getStatus,
    setSelectedTab,
    getSelectedTabView,
  };
};
