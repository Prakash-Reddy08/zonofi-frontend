import React, { useState, useEffect } from 'react';
import { AlertMessage } from '../AlertMessage';
import { FIRM_DETAILS, GSTPROFILE, PAYMENTS, NOTIFICATION_SETTINGS } from './constants';
import Settings from './Settings';
import SettingsWeb from './Settings.web';
import {
  useAppSelector,
  getWorkspace,
  useLazyGetWorkspaceQuery,
  getUserData,
  getHierarchyItems,
  useLazyGetHierarchyListQuery,
  useUpdateWorkspaceDetailsMutation,
  useUpdateWorkspaceCredentialsMutation,
  useUpdateUserMutation,
} from '@zonofi/seller-rtk-store';
import { useLocation } from 'react-router-dom';
import { isWeb } from '@zonofi/seller-utilities';
import { ALL_ROUTES } from '@zonofi/shared';

const Container = (props) => {
  const workspaceData = useAppSelector(getWorkspace);
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const workspaceId = workspaceData.id;
  const userData = useAppSelector(getUserData);
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  const hierarchyList = getHierarchyItems();
  const [updateWorkspaceDetails] = useUpdateWorkspaceDetailsMutation();
  const [updateWorkspaceCredentials] = useUpdateWorkspaceCredentialsMutation();
  const [updateUserToServer] = useUpdateUserMutation();
  const [activeTab, setActiveTab] = useState(
    FIRM_DETAILS
  );
  const pathName = useLocation()?.pathname

  useEffect(() => {
    switch (pathName) {
      case ALL_ROUTES.FIRM_DETAILS.path:
        setActiveTab(FIRM_DETAILS)
        break;
        case ALL_ROUTES.NOTIFICATIONS.path:
        setActiveTab(NOTIFICATION_SETTINGS)  
        break;
        case ALL_ROUTES.PAYMENTS.path:
          setActiveTab(PAYMENTS)
        break;
        case ALL_ROUTES.CREDENTIALS.path:
          setActiveTab(GSTPROFILE)
        break;  
      default:
        break;
    }
    // setActiveTab()
  },[])

  console.log('params', pathName)

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchWorkspace();
    buildData();
  }, []);

  const buildData = () => {
    getHierarchyList({ workspaceId: workspaceId });
  };

  const throwError = () => {
    setIsLoading(false);
    AlertMessage('SOMETHING WENT WRONG', 'Please try again!');
  };

  const onSetActiveTab = (tab) => {
    if (tab !== activeTab) {
      setActiveTab(tab);
    }
  };

  return isWeb() ? (
    <SettingsWeb
      updateWorkspaceCredentials={updateWorkspaceCredentials}
      updateUserToServer={updateUserToServer}
      userData={userData}
      setIsLoading={setIsLoading}
      getWorkspace={fetchWorkspace}
      throwError={throwError}
      updateWorkspaceDetails={updateWorkspaceDetails}
      workspaceId={workspaceId}
      workspaceData={workspaceData}
      hierarchyList={hierarchyList}
      activeTab={activeTab}
      onSetActiveTab={onSetActiveTab}
      isLoading={isLoading}
    />
  ) : (
    <Settings
      updateWorkspaceCredentials={updateWorkspaceCredentials}
      updateUserToServer={updateUserToServer}
      userData={userData}
      setIsLoading={setIsLoading}
      getWorkspace={fetchWorkspace}
      throwError={throwError}
      updateWorkspaceDetails={updateWorkspaceDetails}
      workspaceId={workspaceId}
      workspaceData={workspaceData}
      hierarchyList={hierarchyList}
      activeTab={activeTab}
      onSetActiveTab={onSetActiveTab}
      isLoading={isLoading}
      navigation={props?.navigation}
    />
  );
};

export default Container;
