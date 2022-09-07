import React from 'react';
import { Image, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LoadingOverlay from '../../Common/Components/LoadingOverlay';
import Logo from '../../Assets/ZonoLogoSimple.png';
import Header from './header';
import Sidebar from './sidebar';
import FirmDetails from './FirmDetails/Container';
import UserProfile from './UserProfile/Container';
import GSTProfile from './GSTProfile/Container';
import CustomSettings from './CustomSettings/Container';
import {
  FIRMDETAILS,
  USERPROFILE,
  GSTPROFILE,
  CUSTOMSETTINGS,
} from './constants';

export default (props) => {
  const {
    isSaveActive,
    onSaveClick,
    onCancelClick,
    activeTab,
    onSetActiveTab,
    isLoading,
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

  const renderLogo = () => <Image style={styles.logo} source={Logo as any} />;

  return (
    <>
      <Header
        isSaveActive={isSaveActive}
        onSaveClick={onSaveClick}
        onCancelClick={onCancelClick}
      />
      <View style={{ flexDirection: 'row', height: '100%' }}>
        <Sidebar
          activeTab={activeTab}
          setActiveTab={onSetActiveTab}
          phone={userData?.mobile ?? ''}
          firstName={userData?.firstName ?? ''}
          userData={userData}
          updateUserToServer={updateUserToServer}
        />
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
        {renderLogo()}
      </View>
    </>
  );
};

const styles = EStyleSheet.create({
  logo: {
    position: 'absolute',
    width: 246,
    height: 240,
    bottom: 50,
    right: -40,
    opacity: 0.1,
  },
});
