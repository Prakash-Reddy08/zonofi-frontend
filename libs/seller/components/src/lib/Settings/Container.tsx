import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AlertMessage } from '../AlertMessage';
import {
  userOperations,
  workspacesOperations,
  hierarchyOperations,
} from '@zonofi/seller-store';
import { USERPROFILE, GSTPROFILE } from './constants';
import Settings from './Settings';
import { isWeb } from '@zonofi/seller-helpers';
import SettingsWeb from './Settings.web';

const Container = (props) => {
  const navigation = useNavigation();
  const route = useRoute();
  const [activeTab, setActiveTab] = useState(
    route.params ? GSTPROFILE : USERPROFILE
  );
  const {
    workspaceData,
    hierarchyList,
    workspaceId,
    getWorkspace,
    userData,
    updateWorkspaceCredentials,
    updateUserToServer,
    getHierarchyList,
  } = props;

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getWorkspace();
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
      getWorkspace={getWorkspace}
      throwError={throwError}
      updateWorkspaceDetails={props.updateWorkspaceDetails}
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
      getWorkspace={getWorkspace}
      throwError={throwError}
      updateWorkspaceDetails={props.updateWorkspaceDetails}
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

const mapStateToProps = (state) => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  let hierarchyList = hierarchyOperations.getHierarchyItems();
  console.log('I was in settings state', user);
  return {
    workspaceData,
    workspaceId: user.workspaceId,
    userData: user,
    hierarchyList,
  };
};
export default connect(mapStateToProps, {
  updateWorkspaceDetails: workspacesOperations.updateWorkspaceDetails,
  updateWorkspaceCredentials: workspacesOperations.updateWorkspaceCredentials,
  updateUserToServer: userOperations.updateUserToServer,
  getWorkspace: workspacesOperations.getWorkspacesFromServer,
  getHierarchyList: hierarchyOperations.getHierarchyList,
})(Container);
