import React, { useState } from 'react';
import { ConfigurationConstants, SideBar } from './sidebar';
import { View, StyleSheet } from 'react-native';
import { Header } from './header';
import { useLocation } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import { AppsSubscription } from './appsSubscription';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface ConfigurationsProps {}
export const Configurations: React.FC<ConfigurationsProps> = () => {
  const [activeTab, setActiveTab] = useState(
    ConfigurationConstants.INSTALL_APPS
  );
  const path = useLocation();
  const loggedInUserType = useGetLoggedInUserType();
  return (
    <>
      {loggedInUserType !== 'distributor' && <Header />}
      <View
        style={{
          flexDirection: 'row',
          height: loggedInUserType === 'distributor' ? '100%' : '90%',
        }}
      >
        {loggedInUserType !== 'distributor' && (
          <SideBar activeTab={activeTab} setActiveTab={setActiveTab} />
        )}

        {path?.pathname === ALL_ROUTES.CONFIGURATIONS.path && (
          <AppsSubscription />
        )}
      </View>
    </>
  );
};
