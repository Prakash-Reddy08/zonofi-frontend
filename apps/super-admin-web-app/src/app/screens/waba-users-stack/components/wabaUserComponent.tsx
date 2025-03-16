import React, { useEffect, useState } from 'react';
import { SHARED_SVGS, USERS_LIST } from '@zonofi/shared';
import {
  dispatch,
  getUpdatedWabaUsersList,
  updateRefreshWabaUsersList,
  updateVersionList,
  updateWabaUsersList,
  useAppSelector,
  useLazyGetVersionListQuery,
  useLazyGetWabaUsersListQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';

export const useWabaUserComponent = () => {
  const navigate = useNavigate();

  // API getters and setters
  const [getWabaUsersList, getWabaUsersListResponse] =
    useLazyGetWabaUsersListQuery();
  const [getVersionList, getVersionListResponse] = useLazyGetVersionListQuery();

  // local states
  const [versionUpgradeDrawer, setVersionUpgradeDrawer] =
    useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [selectedWabaUser, setSelectedWabaUser] = useState<any>({});
  const [initialUsers, setInitialUsers] = useState<any>([
    {
      principal: 'John Doe',
      wabaphonenumber: '+1234567890',
      wabaId: 'WABA001',
      projectName: 'Project Alpha',
      currentVersion: '1.0.0',
      newVersion: '1.1.0',
      action: 'Update',
    },
    {
      principal: 'Jane Smith',
      wabaphonenumber: '+1987654321',
      wabaId: 'WABA002',
      projectName: 'Project Beta',
      currentVersion: '2.3.1',
      newVersion: '2.4.0',
      action: 'Update',
    },
    {
      principal: 'Alice Johnson asit biswal Css ',
      wabaphonenumber: '+1122334455',
      wabaId: 'WABA003',
      projectName: 'Project Gamma',
      currentVersion: '3.5.2',
      newVersion: '3.6.0',
      action: 'Review',
    },
    {
      principal: 'Bob Brown',
      wabaphonenumber: '+2233445566',
      wabaId: 'WABA004',
      projectName: 'Project Delta',
      currentVersion: '4.0.0',
      newVersion: '4.1.2',
      action: 'Pending',
    },
    {
      principal: 'Charlie White',
      wabaphonenumber: '+3344556677',
      wabaId: 'WABA005',
      projectName: 'Project Epsilon',
      currentVersion: '5.2.1',
      newVersion: '5.3.0',
      action: 'Update',
    },
    {
      principal: 'Daniel Green',
      wabaphonenumber: '+4455667788',
      wabaId: 'WABA006',
      projectName: 'Project Zeta',
      currentVersion: '6.1.3',
      newVersion: '6.2.5',
      action: 'Approved',
    },
    {
      principal: 'Ella Black',
      wabaphonenumber: '+5566778899',
      wabaId: 'WABA007',
      projectName: 'Project Eta',
      currentVersion: '7.0.2',
      newVersion: '7.1.0',
      action: 'Review',
    },
    {
      principal: 'Frank Wilson',
      wabaphonenumber: '+6677889900',
      wabaId: 'WABA008',
      projectName: 'Project Theta',
      currentVersion: '8.4.0',
      newVersion: '8.5.1',
      action: 'Pending',
    },
  ]);

  const wabakebabMenuOptions = () => {
    return [
      {
        text: 'Edit Details',
        icon: SHARED_SVGS.EditPencilIcon,
        fontColor: '#000000',
        onClick: (id) => {
          console.log('click meee');
        },
      },
      {
        text: 'Version Upgrade',
        icon: SHARED_SVGS.superAdminUpdateIcon,
        fontColor: '#000000',
        onClick: (id) => {
          console.log('click meee');
          setVersionUpgradeDrawer(true);
        },
      },
      {
        text: 'Edit Details',
        icon: SHARED_SVGS.superAdminRewindIcon,
        fontColor: '#000000',
        onClick: (id) => {
          console.log('click meee');
        },
      },
    ];
  };

  // get waba users
  const handleGetWabaUsersList = async () => {
    await getWabaUsersList();
    dispatch(updateRefreshWabaUsersList(false));
  };

  const handleGetVersionList = async () => {
    await getVersionList();
  };

  // useEffects

  useEffect(() => {
    if (selectedTab === 0) {
      (async () => await handleGetWabaUsersList())();
    }
  }, [selectedTab]);

  useEffect(() => {
    (async () => await handleGetVersionList())();
  }, []);

  useEffect(() => {
    if (getWabaUsersListResponse && getWabaUsersListResponse?.isSuccess) {
      dispatch(updateWabaUsersList(getWabaUsersListResponse?.data?.data));
      // setInitialUsers(getWabaUsersListResponse?.data);
    }
  }, [getWabaUsersListResponse]);

  useEffect(() => {
    if (getVersionListResponse && getVersionListResponse?.isSuccess) {
      dispatch(updateVersionList(getVersionListResponse?.data?.data));
    }
  }, [getVersionListResponse]);

  useEffect(() => {
    if (
      (getVersionListResponse && getVersionListResponse?.isLoading) ||
      (getWabaUsersListResponse && getWabaUsersListResponse?.isLoading)
    ) {
      dispatch(updateRefreshWabaUsersList(true));
    } else {
      dispatch(updateRefreshWabaUsersList(false));
    }
  }, [getVersionListResponse, getWabaUsersListResponse]);

  useEffect(() => {
    if (selectedTab === 1) {
      navigate(USERS_LIST.WABA_USERS_MASTER_TEMPLATES);
    }
  }, [selectedTab]);

  return {
    wabakebabMenuOptions,
    versionUpgradeDrawer,
    setVersionUpgradeDrawer,
    selectedTab,
    setSelectedTab,
    initialUsers,
    setInitialUsers,
    selectedWabaUser,
    setSelectedWabaUser,
    handleGetWabaUsersList,
    getWabaUsersListResponse,
    getWabaUsersList,
  };
};
