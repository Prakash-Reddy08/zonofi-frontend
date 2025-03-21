import React, { useContext, useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import {
  dispatch,
  useAppSelector,
  updateChannelNavigation,
  getPrincipalWorkspaceDetails,
  getWorkspace,
  useCartSummaryMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  CUSTOMER_COMMERCE_APP_ROUTES,
  SUPER_ADMIN_ROUTES,
  USERS_LIST,
  ALL_ROUTES,
} from '@zonofi/shared';
import { CartButton } from '@zonofi/seller-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import { LogoutMenu } from '../Home/DistributorHome/LogoutMenu';
import { HelpMenu } from '../HelpMenu';
import { FeedsButton } from '../Feeds';
import Icon from 'react-native-easy-icon';
import './AppHeader.css';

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
  [USERS_LIST?.PRINCIPAL_USERS]: 'Platform Principal Users',
  [USERS_LIST?.MAPPING_REPORT]: 'Platform Mapping Report',
  [USERS_LIST?.WABA_USERS]: 'Waba Users',
};

export const AppHeader = ({
  selectedSidebarKey,
  toggleKeyboardShortcutsModal = () => {},
}) => {
  const location = useLocation();

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const ref = useRef(null);

  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);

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

  const renderHeaderLeft = () => {
    let displayText =
      selectedSidebarKey === 'principals'
        ? selectedPrincipalName
        : sidebarKeyDisplayTextMap[selectedSidebarKey];
    if (loggedInUserType !== 'distributor' && selectedSidebarKey === 'sales') {
      displayText = workspace?.businessDetails?.legalName ?? '';
    }
    if (loggedInUserType === 'super-admin') {
      displayText = sidebarKeyDisplayTextMapForSuperAdmin[location.pathname];
    }
    if (
      location.pathname === ALL_ROUTES.COMMUNICATION_BASE_ROUTE.path ||
      location.pathname === ALL_ROUTES.THREAD_BASE_ROUTE.path
    ) {
      displayText = 'Messages';
    }
    if (location?.state?.headerText) {
      displayText = location.state.headerText;
    }
    return (
      <View style={[styles.flexRow, styles.gap10, { alignItems: 'center' }]}>
        {location?.state?.headerText && (
          <Icon
            type={'entypo'}
            name={'chevron-thin-left'}
            onPress={() => navigate(-1)}
            size={16}
          />
        )}
        <Text
          style={[
            {
              color: '#1D1D22',
              fontSize: location?.state?.headerText && 16,
            },
            location?.state?.headerText
              ? theme.fontConfig.regular
              : theme.fontConfig.bold,
          ]}
          nativeID={!location?.state?.headerText && 'seller-app-header'}
        >
          {displayText}
        </Text>
      </View>
    );
  };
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
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 0.0, x: 0.0 }}
    >
      <View
        style={[
          // @ts-ignore
          {
            flexDirection: 'row',
            borderRadius: 4,
            margin: 8,
            marginBottom: 0,
            paddingHorizontal: 12,
            paddingVertical: 8,
            alignItems: 'center',
            maxWidth: '110vw',
            justifyContent: 'space-between',
          },
          { backgroundColor: theme.header.primary },
        ]}
      >
        {renderHeaderLeft()}
        <View style={{ display: 'flex', flexDirection: 'row' }}>
          {/* {  renderHeaderRight()} */}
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
                    isHeader={true}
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
