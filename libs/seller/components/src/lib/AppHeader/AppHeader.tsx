import React, { useContext, useEffect, useRef } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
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
import { useNavigate } from 'react-router-dom';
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

  const navigate = useNavigate();
  const workspace = useAppSelector(getWorkspace);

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
        <HelpMenu />
        <FeedsButton />
        {loggedInUserType === 'principal' && (
          <Popup
            trigger={
              <Icon
                type={'entypo'}
                name={'dots-three-vertical'}
                color={'#9295A5'}
                size={24}
              />
            }
            on={['click']}
            position={['bottom center', 'top center']}
            closeOnDocumentClick
            arrowStyle={{ color: theme.highlight.secondary }}
            closeOnEscape
          >
            <View
              style={{
                backgroundColor: theme.highlight.secondary,
                paddingHorizontal: 20,
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  navigate(PRINCIPAL_COMMERCE_APP_ROUTES.CFA_SETTINGS);
                  ref.current && ref?.current?.close();
                }}
              >
                <Text
                  style={{
                    color: theme.text.primary,
                    fontSize: 14,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                >
                  Settings
                </Text>
              </TouchableOpacity>
            </View>
          </Popup>
        )}
        <LogoutMenu />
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
