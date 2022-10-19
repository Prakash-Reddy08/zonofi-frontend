import React, { useState } from 'react';
import { Image, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LoadingOverlay from '../LoadingOverlay';
import { PNGS } from '../Assets';
import FirmDetails from './FirmDetails/Container';
import UserProfile from './UserProfile/Container';
import GSTProfile from './GSTProfile/Container';
import CustomSettings from './CustomSettings/Container';
import {
  FIRMDETAILS,
  USERPROFILE,
  GSTPROFILE,
  CUSTOMSETTINGS,
  COMMUNICATION,
} from './constants';
import SidebarWeb from './sidebar.web';
import { SettingHeaderWeb } from '.';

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

  const renderLogo = () => (
    <Image style={styles.logo} source={{ uri: PNGS.ZonoLogoV2 }} />
  );

  const [customTab, setCustomTab] = useState(COMMUNICATION);
  return (
    <>
      {activeTab !== CUSTOMSETTINGS ? (
        <SettingHeaderWeb
          isSaveActive={isSaveActive}
          onSaveClick={onSaveClick}
          onCancelClick={onCancelClick}
        />
      ) : (
        <SettingHeaderWeb
          isSaveActive={isSaveActive}
          onSaveClick={onSaveClick}
          onCancelClick={onCancelClick}
          show={true}
        />
      )}
      <View style={{ flexDirection: 'row', height: '100%' }}>
        <SidebarWeb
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
            updateUserToServer={updateUserToServer}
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
            activeTab={customTab}
            setActiveTab={setCustomTab}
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
