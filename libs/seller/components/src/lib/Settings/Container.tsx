import React, { useState, useEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AlertMessage } from '../AlertMessage';
import { USERPROFILE, GSTPROFILE, FIRM_DETAILS } from './constants';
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
import { isWeb } from '@zonofi/seller-utilities';

const Container = () => {
  const workspaceData = useAppSelector(getWorkspace);
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const workspaceId = workspaceData.id;
  const userData = useAppSelector(getUserData);
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  const hierarchyList = getHierarchyItems();
  const [updateWorkspaceDetails] = useUpdateWorkspaceDetailsMutation();
  const [updateWorkspaceCredentials] = useUpdateWorkspaceCredentialsMutation();
  const [updateUserToServer] = useUpdateUserMutation();
  const navigation = useNavigation();
  const route = useRoute();
  const [activeTab, setActiveTab] = useState(
    FIRM_DETAILS
  );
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

  console.log('userData', userData)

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
      navigation={navigation}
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
      navigation={navigation}
    />
  );
};

export default Container;
