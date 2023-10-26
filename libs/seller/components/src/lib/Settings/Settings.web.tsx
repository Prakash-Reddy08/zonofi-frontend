import React, {useRef, useEffect, useState } from 'react';
import { Image, View, Animated } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LoadingOverlay from '../LoadingOverlay';
import { PNGS } from '../Assets';
import FirmDetails from './FirmDetails/Container';
import GSTProfile from './GSTProfile/Container';
import NotificationSettings from './CustomSettings/Container';
import { PaymentSettingsWeb } from './CustomSettings/PaymentSettingsWeb';
import { useLocation, useNavigate} from 'react-router-dom';
import { NOTIFICATION_SETTINGS } from './constants';
import SidebarWeb from './sidebar.web';
import { SettingHeaderWeb } from './header.web';
import { Environment, getConfigValue, ALL_ROUTES } from '@zonofi/shared';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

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

  const path = useLocation();
  const navigate = useNavigate()

  const state = path.state;


  console.log('state47', state)

  const renderLogo = () => (
    <Image style={styles.logo} source={{ uri: PNGS.ZonoLogoV2 }} />
  );

  const slideAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (state?.prevRoute?.includes('home')) {
      console.log('triggered')
      Animated.timing(slideAnim, {
        toValue: 70, // Slide to the right by 70 units
        duration: 250,
        useNativeDriver: true,
      }).start();
      navigate('', {state: { prevRoute: ''}});
    }
  }, []);

  

  return (
    <>
      {/* <SettingHeaderWeb
          isSaveActive={isSaveActive}
          onSaveClick={onSaveClick}
          onCancelClick={onCancelClick}
          show={activeTab === NOTIFICATION_SETTINGS}
        /> */}
      <View style={{ flexDirection: 'row', height: '100%' }}>
        {/* <SidebarWeb activeTab={activeTab} setActiveTab={onSetActiveTab} /> */}
        {path?.pathname === ALL_ROUTES.FIRM_DETAILS.path && (
           <Animated.View
           style={{
             transform: [{ translateX: slideAnim }],
             marginLeft:  state?.prevRoute?.includes('home') ? -70 : 0,
             width: '100%'
           }}
         >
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
          
         </Animated.View>
         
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
