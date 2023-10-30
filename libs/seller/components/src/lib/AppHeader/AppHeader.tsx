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
  useLazyListCartQuery,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  CUSTOMER_COMMERCE_APP_ROUTES,
  PRINCIPAL_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { CartButton } from '@zonofi/seller-design-system';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import Popup from 'reactjs-popup';
import { LogoutMenu } from '../Home/DistributorHome/LogoutMenu';
import { HelpMenu } from '../HelpMenu';
import { FeedsButton } from '../Feeds';

const sidebarKeyDisplayTextMap = {
  principals: '',
  sales: 'Sales Account',
  settings: 'Platform Settings',
  reports: 'Reports',
  customers: 'Support User',
};

const renderHeaderTitle = (
  selectedSidebarKey,
  loggedInUserType,
  theme,
  selectedPrincipalName,
  workspace
) => {
  let displayText =
    selectedSidebarKey === 'principals'
      ? selectedPrincipalName
      : sidebarKeyDisplayTextMap[selectedSidebarKey];
  if (loggedInUserType !== 'distributor' && selectedSidebarKey === 'sales') {
    displayText = workspace;
  }
  return (
    <Text
      style={{
        ...theme.fontConfig.bold,
        color: theme.text.primary,
        fontSize: 16,
      }}
    >
      {displayText}
    </Text>
  );
};

export const AppHeader = ({ selectedSidebarKey }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const ref = useRef(null);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const [marginLeft, setMarginLeft] = useState(0);

  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);
  const location = useLocation();
  const state = location.state;

  useEffect(() => {
    if (state?.prevRoute?.includes('home')) {
      Animated.timing(slideAnim, {
        toValue: 70, // Slide to the right by 70 units
        duration: 250,
        useNativeDriver: true,
      }).start();
      setMarginLeft(-70)
    } else {
      setMarginLeft(0)
    }
  }, []);

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const selectedPrincipalName = principalWorkspaceDetails.spaceName;
  const [fetch, response] = useLazyListCartQuery();

  useEffect(() => {
    if (!_.isEmpty(principalWorkspaceDetails?.inviteId)) {
      fetch({
        workspaceId: principalWorkspaceDetails.sellerId,
        body: {
          customerId: principalWorkspaceDetails.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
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
        {loggedInUserType !== 'support' && (
          <>
            {' '}
            <HelpMenu />
            <FeedsButton />
          </>
        )}

        <LogoutMenu />
      </View>
    );
  };

  return (
    <Animated.View
      style={{
        transform: [{ translateX: slideAnim }],
        marginLeft,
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
          <View style={[{ flexDirection: 'row' }]}>
            {renderHeaderTitle(
              selectedSidebarKey,
              loggedInUserType,
              theme,
              selectedPrincipalName,
              workspace.spaceName
            )}
          </View>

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
                      summary={response?.data?.summary}
                      isLoading={response?.isFetching}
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
