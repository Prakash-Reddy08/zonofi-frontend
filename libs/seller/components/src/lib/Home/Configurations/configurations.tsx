import React, { useState } from 'react';
import { ConfigurationConstants } from './sidebar';
import { View } from 'react-native';
import { useLocation } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import { AppsSubscription } from './appsSubscription';

interface ConfigurationsProps {}
export const Configurations: React.FC<ConfigurationsProps> = () => {
  const [activeTab, setActiveTab] = useState(
    ConfigurationConstants.INSTALL_APPS
  );
  const path = useLocation();
  return (
    <>
      {/* <Header /> */}
      <View
        style={{
          flexDirection: 'row',
          height: '100%',
        }}
      >
        {/* <SideBar activeTab={activeTab} setActiveTab={setActiveTab} /> */}
        {path?.pathname === ALL_ROUTES.CONFIGURATIONS.path && (
          <AppsSubscription />
        )}
      </View>
    </>
  );
};
