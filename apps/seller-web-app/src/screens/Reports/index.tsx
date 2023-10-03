import React, { useContext } from 'react';
import { Dimensions, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { AppHeader, Reports } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';
import { useGetSelectedSidebarKey } from '../../navigation/navigator';
import NewReports from "./reportsScreen"

export const ReportsLayout = () => {
  const { width, height } = Dimensions.get('window');
  console.log('dim', width, height);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedSidebarKey = useGetSelectedSidebarKey();


  return (
   
      <LinearGradient
      style={{ display: 'flex', flexDirection: 'row', flex: 1 }}
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
    >
      <View style={{ flex: 1 }}>
          <AppHeader selectedSidebarKey={'reports'} />
          <NewReports />
      </View>
    </LinearGradient>
   
  );
};
