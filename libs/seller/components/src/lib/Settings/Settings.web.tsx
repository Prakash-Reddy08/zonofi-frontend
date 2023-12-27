import React from 'react';
import { View } from 'react-native';
import LoadingOverlay from '../LoadingOverlay';
import GSTProfile from './GSTProfile/Container';
import NotificationSettings from './CustomSettings/Container';
import { PaymentSettingsWeb } from './CustomSettings/PaymentSettingsWeb';
import { useLocation } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import { MyAccount } from '../MyAccount';

export default (props) => {
  const {
    isLoading,
    workspaceData,
    workspaceId,
    getWorkspace,
    throwError,
    setIsLoading,
    updateWorkspaceCredentials,
  } = props;
  const path = useLocation();

  return (
    <View style={{ flexDirection: 'row', height: '100%' }}>
      {path?.pathname === ALL_ROUTES.FIRM_DETAILS.path && <MyAccount />}
      {path?.pathname === ALL_ROUTES.PAYMENTS.path && <PaymentSettingsWeb />}
      {path?.pathname === ALL_ROUTES.CREDENTIALS.path && (
        <GSTProfile
          workspaceId={workspaceId}
          setIsLoading={setIsLoading}
          workspaceData={workspaceData}
          throwError={throwError}
          getWorkspace={getWorkspace}
          updateWorkspaceCredentials={updateWorkspaceCredentials}
        />
      )}
      {path?.pathname === ALL_ROUTES.NOTIFICATIONS.path && (
        <NotificationSettings setIsLoading={setIsLoading} />
      )}
      {isLoading && <LoadingOverlay />}
    </View>
  );
};
