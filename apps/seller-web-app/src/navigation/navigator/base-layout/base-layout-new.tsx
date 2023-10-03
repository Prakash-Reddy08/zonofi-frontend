/* eslint-disable react/jsx-no-useless-fragment */
import {
  clearAppliedFilter,
  clearSession,
  dispatch,
  getAllWorkspaces,
  getBrowseProductsStatus,
  getCurrentWorkspaceId,
  getLinkedWorkspaces,
  getUser,
  getUserData,
  removeEvents,
  selectWorkspace,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, imageTitle } from '@zonofi/shared';
import React, {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import _ from 'lodash';
import {
  ConfigSettingsHeader,
  CustomAvatar,
  PrincipalHeaderNew,
  ProtectedTouchableOpacity,
  SalesSettingsHeader,
  Tooltip,
  AppHeader,
} from '@zonofi/seller-components';
import { sideBar } from '../sidebar/sideBar';
import { useNavigate } from 'react-router-dom';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import { PrimarySideBar } from '../primary-sidebar/primary-sidebar';
import { useGetSelectedSidebarKey } from '../helpers/get-selected-sidebar-key';

export interface BaseLayoutProps {
  component: any;
  header?: boolean;
  settingsHeader?: boolean;
  configSettingsHeader?: boolean;
}

const BaseLayout: React.FC<BaseLayoutProps> = ({
  component,
  header,
  settingsHeader,
  configSettingsHeader,
}) => {
  const currentTheme = useContext(ThemeContext);
  const navigate = useNavigate();
  const scrollViewRef = useRef<ScrollView>(null);
  const [showScrollArrow, setShowScrollArrow] = useState(false);
  const [scrolledToEnd, setScrolledToEnd] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();

  const selectedSidebarKey = useGetSelectedSidebarKey();

  const { theme } = currentTheme;
  function getWindowHeight() {
    return window.innerHeight;
  }

  useEffect(() => {
    if (getWindowHeight() < 950 && loggedInUserType !== 'distributor') {
      setShowScrollArrow(true);
    }
  }, []);

  return (
    <LinearGradient
      style={{ display: 'flex', flexDirection: 'row', flex: 1 }}
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
    >
      <PrimarySideBar />

      <View style={{ flex: 1 }}>
        {header && !configSettingsHeader && (
          <AppHeader selectedSidebarKey={selectedSidebarKey} />
        )}
        {settingsHeader && !configSettingsHeader && <SalesSettingsHeader />}
        {configSettingsHeader && <ConfigSettingsHeader />}
        {component}
      </View>
    </LinearGradient>
  );
};

export default BaseLayout;

const styles = StyleSheet.create({
  sideBar: {
    justifyContent: 'space-between',
    paddingTop: 20,
    alignItems: 'center',
    borderRadius: 4,
    marginVertical: 8,
    marginLeft: 10,
    flex: 0.07,
  },
  sideBar2: {
    justifyContent: 'space-between',
    paddingTop: 20,
    alignItems: 'center',
    borderRadius: 4,
    marginVertical: 8,
    marginLeft: 0,
    flex: 0.07,
  },
  sideBarBottom: {
    justifyContent: 'flex-end',
    marginBottom: 15,
    alignItems: 'center',
    height: '25%',
  },
});
