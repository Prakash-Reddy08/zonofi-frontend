import React from 'react';
import { Image, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LoadingOverlay from '../LoadingOverlay';
import { PNGS } from '../Assets';
import GSTProfile from './GSTProfile/Container';
import NotificationSettings from './CustomSettings/Container';
import { PaymentSettingsWeb } from './CustomSettings/PaymentSettingsWeb';
import { useLocation } from 'react-router-dom';
import { Environment, getConfigValue, ALL_ROUTES } from '@zonofi/shared';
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
  const env = getConfigValue('ENV');

  const path = useLocation();

  const renderLogo = () => (
    <Image style={styles.logo} source={{ uri: PNGS.ZonoLogoV2 }} />
  );

  return (
      <View style={{ flexDirection: 'row', height: '100%' }}>
        {path?.pathname === ALL_ROUTES.FIRM_DETAILS.path && (
          <MyAccount />
        )}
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
        {env !== Environment.PHARM_CONNECT && renderLogo()}
      </View>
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
