import React, { useState } from 'react';
import { Image, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LoadingOverlay from '../LoadingOverlay';
import { PNGS } from '../Assets';
import FirmDetails from './FirmDetails/Container';
import UserProfile from './UserProfile/Container';
import GSTProfile from './GSTProfile/Container';
import CustomSettings from './CustomSettings/Container';
import { PaymentSettings } from './CustomSettings';
import {
  FIRMDETAILS,
  USERPROFILE,
  GSTPROFILE,
  CUSTOMSETTINGS,
  COMMUNICATION,
  PAYMENTS,
} from './constants';
import SidebarWeb from './sidebar.web';
import { SettingHeaderWeb } from '.';
import { Environment, getConfigValue } from '@zonofi/shared';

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
  const env = getConfigValue('ENV');

  const renderLogo = () => (
    <Image style={styles.logo} source={{ uri: PNGS.ZonoLogoV2 }} />
  );

  return (
    <>
      <SettingHeaderWeb
        isSaveActive={isSaveActive}
        onSaveClick={onSaveClick}
        onCancelClick={onCancelClick}
        show={activeTab === CUSTOMSETTINGS}
      />
      <View style={{ flexDirection: 'row', height: '100%' }}>
        <SidebarWeb activeTab={activeTab} setActiveTab={onSetActiveTab} />
        {activeTab === FIRMDETAILS && (
          <FirmDetails 
            setIsLoading={setIsLoading} 
            workspaceData={workspaceData}
            workspaceId={workspaceId}
            getWorkspace={getWorkspace}
            updateWorkspaceDetails={updateWorkspaceDetails}
            throwError={throwError}
            hierarchyList={hierarchyList}
            userData={userData}
            updateUserToServer={updateUserToServer}
          />
        )}
          {activeTab === PAYMENTS && (
              <PaymentSettings />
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
          <CustomSettings setIsLoading={setIsLoading} />
        )}
        {isLoading && <LoadingOverlay />}
         {env !== Environment.PHARMAQA && renderLogo()}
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
