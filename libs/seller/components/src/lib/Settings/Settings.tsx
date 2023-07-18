//@ts-nocheck
import React, { useEffect } from 'react';
import { BackHandler } from 'react-native';
import LoadingOverlay from '../LoadingOverlay';
import Header from './header';
import Sidebar from './sidebar';
import FirmDetails from './FirmDetails/Container';
import UserProfile from './UserProfile/Container';
import GSTProfile from './GSTProfile/Container';
import CustomSettings from './CustomSettings/Container';
import CustomSetting from './CustomSetting';
import { PaymentSettings } from './CustomSettings';
import {
  FIRMDETAILS,
  USERPROFILE,
  GSTPROFILE,
  CUSTOMSETTINGS,
  PAYMENTS,
} from './constants';

export default (props) => {
  const {
    activeTab,
    onSetActiveTab,
    isLoading,
    navigation,
    workspaceData,
    hierarchyList,
    workspaceId,
    getWorkspace,
    throwError,
    updateWorkspaceDetails,
    setIsLoading,
    userData,
    updateUserToServer,
    updateWorkspaceCredentials,
  } = props;

  const goBack = () => {
    switch (activeTab) {
      case '':
        return () => navigation.goBack();
      default:
        return () => onSetActiveTab('');
    }
  };

  const hardwareBackPress = () => {
    switch (activeTab) {
      case '':
        navigation.goBack();
      default:
        onSetActiveTab('');
    }
    return true;
  };

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
    };
  }, [activeTab]);

  const headerTitle = () => {
    switch (activeTab) {
      case FIRMDETAILS:
        return 'Firm Details';
      case USERPROFILE:
        return 'User Profile';
      case GSTPROFILE:
        return 'GST Portal Credentials';
      case CUSTOMSETTINGS:
        return 'Settings';
      default:
        return 'Preferences';
    }
  };

  return (
    <>
      <Header title={headerTitle()} goBack={goBack()} />
      {activeTab === '' && (
        <Sidebar
          activeTab={activeTab}
          setActiveTab={onSetActiveTab}
          profilePic={userData?.profilePic ?? ''}
          phone={userData?.mobile ?? ''}
          firstName={userData?.firstName ?? ''}
          userData={userData}
          updateUserToServer={updateUserToServer}
          throwError={throwError}
        />
      )}
      {activeTab === FIRMDETAILS && (
        <FirmDetails
          setIsLoading={setIsLoading}
          workspaceData={workspaceData}
          workspaceId={workspaceId}
          getWorkspace={getWorkspace}
          updateWorkspaceDetails={updateWorkspaceDetails}
          throwError={throwError}
          hierarchyList={hierarchyList}
        />
      )}
      
      {activeTab === PAYMENTS && (
              <PaymentSettings />
            )}
      {activeTab === USERPROFILE && (
        <UserProfile
          setIsLoading={setIsLoading}
          userData={userData}
          throwError={throwError}
          updateUserToServer={updateUserToServer}
        />
      )}
      {activeTab === GSTPROFILE && (
        <GSTProfile
          workspaceId={workspaceId}
          setIsLoading={setIsLoading}
          workspaceData={workspaceData}
          throwError={throwError}
          getWorkspace={getWorkspace}
          updateWorkspaceCredentials={updateWorkspaceCredentials}
        />
      )}
      {activeTab === CUSTOMSETTINGS && (
        <CustomSettings
          setIsLoading={setIsLoading}
          workspaceData={workspaceData}
          workspaceId={workspaceId}
          getWorkspace={getWorkspace}
          updateWorkspaceDetails={updateWorkspaceDetails}
          throwError={throwError}
          hierarchyList={hierarchyList}
        />
      )}
      {isLoading && <LoadingOverlay />}
    </>
  );
};
