import React, { useState } from 'react';
import { Image, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LoadingOverlay from '../LoadingOverlay';
import { PNGS } from '../Assets';
import FirmDetails from './FirmDetails/Container';
import GSTProfile from './GSTProfile/Container';
import NotificationSettings from './CustomSettings/Container';
import { PaymentSettingsWeb } from './CustomSettings/PaymentSettingsWeb';
import { useLocation } from 'react-router-dom';
import {
  FIRM_DETAILS,
  GSTPROFILE,
  NOTIFICATION_SETTINGS,
  PAYMENTS,
} from './constants';
import SidebarWeb from './sidebar.web';
import { SettingHeaderWeb } from '.';
import { Environment, getConfigValue, PHARMA_ROUTES } from '@zonofi/shared';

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

  const path = useLocation()

  const renderLogo = () => (
    <Image style={styles.logo} source={{ uri: PNGS.ZonoLogoV2 }} />
  );

  return (
    <>
      <SettingHeaderWeb
        isSaveActive={isSaveActive}
        onSaveClick={onSaveClick}
        onCancelClick={onCancelClick}
        show={activeTab === NOTIFICATION_SETTINGS}
      />
      <View style={{ flexDirection: 'row', height: '100%' }}>
        <SidebarWeb activeTab={activeTab} setActiveTab={onSetActiveTab} />
        {path?.pathname === PHARMA_ROUTES.FIRM_DETAILS && (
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
          {path?.pathname === PHARMA_ROUTES.PAYMENTS && (
              <PaymentSettingsWeb />
            )}
        {path?.pathname === PHARMA_ROUTES.CREDENTIALS && (
          <GSTProfile
            workspaceId={workspaceId}
            setIsLoading={setIsLoading}
            workspaceData={workspaceData}
            throwError={throwError}
            getWorkspace={getWorkspace}
            updateWorkspaceCredentials={updateWorkspaceCredentials}
          />
        )}
        {path?.pathname === PHARMA_ROUTES.NOTIFICATIONS && (
          <NotificationSettings setIsLoading={setIsLoading} />
        )}
        {isLoading && <LoadingOverlay />}
         {env !== Environment.PHARM_CONNECT && renderLogo()}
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
