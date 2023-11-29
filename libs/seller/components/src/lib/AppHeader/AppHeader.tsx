import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Animated,
} from 'react-native';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import {
  dispatch,
  useAppSelector,
  updateChannelNavigation,
  getPrincipalWorkspaceDetails,
  getWorkspace,
  useCartSummaryMutation,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  CUSTOMER_COMMERCE_APP_ROUTES,
  SUPER_ADMIN_ROUTES,
  USERS_LIST,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { CartButton } from '@zonofi/seller-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import Popup from 'reactjs-popup';
import { LogoutMenu } from '../Home/DistributorHome/LogoutMenu';
import { HelpMenu } from '../HelpMenu';
import { FeedsButton } from '../Feeds';
import { he } from 'date-fns/locale';

const sidebarKeyDisplayTextMap = {
  principals: '',
  sales: 'Sales Account',
  settings: 'Platform Settings',
  reports: 'Reports',
  customers: 'Support User',
};

const sidebarKeyDisplayTextMapForSuperAdmin = {
  [SUPER_ADMIN_ROUTES?.ROLES_LIST]: 'Roles & Access',
  [USERS_LIST?.USERS]: 'Platform Support Users',
};

const renderHeaderTitle = (
  selectedSidebarKey,
  loggedInUserType,
  theme,
  selectedPrincipalName,
  workspace,
  location
) => {
  let displayText =
    selectedSidebarKey === 'principals'
      ? selectedPrincipalName
      : sidebarKeyDisplayTextMap[selectedSidebarKey];
  if (loggedInUserType !== 'distributor' && selectedSidebarKey === 'sales') {
    displayText = workspace;
  }
  if (loggedInUserType === 'super-admin') {
    console.log(
      sidebarKeyDisplayTextMapForSuperAdmin,
      location.pathname,
      'super admin header'
    );
    displayText = sidebarKeyDisplayTextMapForSuperAdmin[location.pathname];
  }

  return (
    <Text
      style={{
        color: '#1D1D22',
        fontFamily: 'Segoe-UI-Bold',
        fontSize: 24,
        fontWeight: 'bold',
      }}
    >
      {displayText}
    </Text>
  );
};

export const AppHeader = ({
  selectedSidebarKey,
  toggleKeyboardShortcutsModal = () => {},
}) => {
  const location = useLocation();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const ref = useRef(null);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const [marginLeft, setMarginLeft] = useState(0);

  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const state = location.state;


  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const selectedPrincipalName = principalWorkspaceDetails.spaceName;
  const [fetch, response] = useCartSummaryMutation();

  useEffect(() => {
    if (!_.isEmpty(principalWorkspaceDetails?.inviteId)) {
      fetch({
        sellerWorkspaceId: principalWorkspaceDetails.sellerId,
        customerId: principalWorkspaceDetails.inviteId,
      });
    }
  }, [principalWorkspaceDetails]);

  React.useEffect(() => {
    dispatch(updateChannelNavigation(''));
  }, []);

  const loggedInUserType = useGetLoggedInUserType();

  const renderHeaderRight = () => {
    return (
      <View style={[styles.flexRow, styles.gap10, { alignItems: 'center' }]}>
        {!['support', 'super-admin'].includes(loggedInUserType) && (
          <>
            {' '}
            <HelpMenu />
            <FeedsButton />
          </>
        )}

        <LogoutMenu
          toggleKeyboardShortcutsModal={toggleKeyboardShortcutsModal}
        />
      </View>
    );
  };

  return (
    <Animated.View
      style={{
        transform: [{ translateX: slideAnim }],
        width: '100%',
      }}
    >
      <LinearGradient
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
        start={{ y: 0.0, x: 0.0 }}
        end={{ y: 0.0, x: 0.0 }}
      >
        <View
          style={[
            {
              flexDirection: 'row',
              borderRadius: 4,
              margin: 8,
              marginBottom: 0,
              paddingHorizontal: 12,
              paddingVertical: 8,
              alignItems: 'center',
              justifyContent: 'space-between',
            },
            { backgroundColor: theme.header.primary },
          ]}
        >
          <Text style={[{ flexDirection: 'row' }]}>
            {renderHeaderTitle(
              selectedSidebarKey,
              loggedInUserType,
              theme,
              selectedPrincipalName,
              workspace.spaceName,
              location
            )}
          </Text>

          <View style={{ display: 'flex', flexDirection: 'row' }}>
            {renderHeaderRight()}
            {loggedInUserType === 'distributor' &&
              selectedSidebarKey === 'principals' && (
                <>
                  <View
                    style={{
                      width: 1,
                      // height: 40,
                      marginHorizontal: 10,
                      backgroundColor: theme.filter.divider,
                    }}
                  />
                  <View style={{ marginTop: 2 }}>
                    <CartButton
                      navigateToUploadOrderFilePath={() =>
                        navigate(
                          CUSTOMER_COMMERCE_APP_ROUTES.UPLOAD_ORDER.method(
                            selectedPrincipalName
                          )
                        )
                      }
                      navigateToSearchAndOrderPath={() =>
                        navigate(
                          CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.method(
                            selectedPrincipalName
                          )
                        )
                      }
                      // summary={response?.data}
                      isLoading={response?.isLoading}
                    />
                  </View>
                </>
              )}
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
  },
  gap10: {
    // @ts-ignore
    gap: 10,
  },
});
