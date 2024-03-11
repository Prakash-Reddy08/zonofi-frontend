import { ProtectedTouchableOpacity } from '@zonofi/seller-components';
import {
  clearAllMessageData,
  clearAppliedFilter,
  dispatch,
  getHasUnreadMessageData,
  getKycStatus,
  getSelectedPrincipalAccount,
  getWorkspace,
  updateCurrentChannel,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import {
  ALL_ROUTES,
  colors,
  CustomPopUp,
  CustomSvg,
  Environment,
  getConfigValue,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { Hoverable } from 'react-native-web-hover';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGetSelectedSidebarKey } from '../helpers/get-selected-sidebar-key';
import PrincipalSelectionDropDownButton from './sidebar-right-map/principal-selection-deopdown-button/principal-selection-dropdown-button';
import { SidebarRightItem } from './sidebar-right-map/sidebar-right-customer-map';
import { sidebarRightMap } from './sidebar-right-map/sidebar-right-map';
import { DtTourSidebarRightRefs } from '../base-layout/base-layout-new';
import { PoweredBy } from '@zonofi/seller-design-system';

interface SideBarRightProps {
  tourRefs: DtTourSidebarRightRefs;
}

export const SidebarRight: React.FC<SideBarRightProps> = ({ tourRefs }) => {
  const { theme } = useContext(ThemeContext);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const loggedInUser = useGetLoggedInUserType();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const selectedSidebarKey = useGetSelectedSidebarKey();
  const workspace = useAppSelector(getWorkspace);
  const hasUnreadMessages = useAppSelector(getHasUnreadMessageData);

  const kycStatus = useAppSelector(getKycStatus);
  const connectedPOD = useGetConnectedPOD();
  const isApproved = kycStatus === 'APPROVED';

  const getFilteredSideBarKey = (settings: SidebarRightItem[]) => {
    return settings?.filter((item) => {
      if (item?.displayText === 'GST Portal') {
        return workspace?.isSeller && item;
      } else if (item?.displayText === 'Payments') {
        return isApproved && item;
      } else if (item?.displayText === 'Import History') {
        return connectedPOD.pod !== 'pharmConnect' && item;
      } else if (item?.displayText === 'Import') {
        return isZonoDigital && item;
      } else {
        return item;
      }
    });
  };

  const renderAppSideBar = () => {
    const obj = sidebarRightMap(loggedInUser);

    const settings = getFilteredSideBarKey(obj?.settings);
    const filteredObj = { ...obj, settings };

    const sideBarList = filteredObj[selectedSidebarKey];
    const handleSideBarEntityClick = (prop) => {
      if (!prop.disable) {
        navigate(prop.path);
      }
      if (prop.pathMethod) {
        navigate(prop.pathMethod(selectedPrincipalName));
      }
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
      dispatch(updateCurrentChannel(''));
      dispatch(clearAllMessageData());
    };

    const renderSideBarButton = (
      sidebarData: SidebarRightItem,
      isPrincipalsSelected
    ) => {
      let isHighlighted = false;
      let unreadMarker = false;
      const currentPath = location.pathname;

      const { icon, path, pathMethod, displayText } = sidebarData;
      if (
        pathMethod &&
        currentPath.includes(pathMethod(selectedPrincipalName))
      ) {
        isHighlighted = true;
      }

      if (displayText === 'Config Settings') {
        const isIncludes = [
          ALL_ROUTES.CUSTOMER_SETTINGS.path,
          ALL_ROUTES.WORKSPACE_SETTINGS.path,
          ALL_ROUTES.DIVISION_CONFIGURATION_SETTINGS.path,
          ALL_ROUTES.CUSTOMER_GROUP_SETTINGS.path,
        ].includes(currentPath);
        if (isIncludes) {
          isHighlighted = true;
        }
      }
      if (displayText === 'Customer Hierarchy') {
        const isIncludes = [
          ALL_ROUTES.HIERARCHY_CREATE.path,
          ALL_ROUTES.HIERARCHY_GROUP.path,
          ALL_ROUTES.HIERARCHY_GROUP_CREATE.path,
          ALL_ROUTES.HIERARCHY_SEGMENTATION.path,
        ].includes(currentPath);
        if (isIncludes) {
          isHighlighted = true;
        }
      }
      if (path && currentPath.includes(path)) {
        isHighlighted = true;
      }
      if (displayText === 'Channels') {
        unreadMarker = hasUnreadMessages.channel;
      }
      if (displayText === 'Threads') {
        unreadMarker = hasUnreadMessages.thread;
      }

      return (
        <Hoverable>
          {({ hovered }) => (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                flex: 1,
              }}
            >
              {unreadMarker && (
                <View
                  style={{
                    height: 10,
                    width: 10,
                    borderRadius: 10,
                    backgroundColor: 'red',
                    position: 'absolute',
                    zIndex: 1,
                    top: 10,
                    right: 20,
                  }}
                />
              )}
              {displayText === 'Customers' && isPharmConnect ? (
                <CustomPopUp
                  icon={
                    <View
                      style={[
                        {
                          backgroundColor: hovered
                            ? '#ffffff33'
                            : 'transparent',
                          justifyContent: 'center',
                          alignItems: 'center',
                          paddingVertical: 10,
                          borderRadius: 4,
                          flex: 1,
                        },
                      ]}
                    >
                      <CustomSvg
                        colors={
                          isHighlighted
                            ? { fill: theme.sideBar.right.hoverIconColor }
                            : { fill: theme.sideBar.right.iconColor }
                        }
                        width={24}
                        height={24}
                        svg={icon}
                      />
                      <Text
                        style={{
                          color: isHighlighted
                            ? theme.sideBar.right.hoverIconColor
                            : theme.sideBar.right.iconColor,
                          textAlign: 'center',
                          fontSize: 12,
                          ...theme.fontConfig.semiBold,
                        }}
                        nativeID="seller-sidebar-text"
                      >
                        {displayText}
                      </Text>
                    </View>
                  }
                  arrow={true}
                  color={'transparent'}
                  event={'hover'}
                  content={
                    <span
                      style={{
                        marginTop: -17,
                        color: colors.white.color,
                        ...theme.fontConfig.regular,
                        fontSize: 13,
                      }}
                    >
                      Distributors
                    </span>
                  }
                  border={{
                    borderRadius: 3,
                  }}
                />
              ) : (
                <View
                  style={[
                    {
                      backgroundColor: hovered ? '#ffffff33' : 'transparent',
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingVertical: 10,
                      borderRadius: 4,
                      flex: 1,
                    },
                  ]}
                >
                  <CustomSvg
                    colors={
                      isHighlighted
                        ? { fill: theme.sideBar.right.hoverIconColor }
                        : { fill: theme.sideBar.right.iconColor }
                    }
                    width={24}
                    height={24}
                    svg={icon}
                  />
                  <Text
                    style={{
                      color: isHighlighted
                        ? theme.sideBar.right.hoverIconColor
                        : theme.sideBar.right.iconColor,
                      textAlign: 'center',
                      fontSize: 12,
                      ...theme.fontConfig.semiBold,
                    }}
                    nativeID="seller-sidebar-text"
                  >
                    {displayText}
                  </Text>
                </View>
              )}

              {/* {isHighlighted && (
                <View
                  style={{
                    width: 5,
                    backgroundColor: colors.royalOrange.color,
                    height: '100%',
                    position: 'absolute',
                    right: 0,
                  }}
                />
              )} */}
            </View>
          )}
        </Hoverable>
      );
    };

    const isPrincipalsSelected = selectedSidebarKey === 'principals';
    const isShowPrincipalDropDown =
      selectedSidebarKey === 'principals' ||
      (loggedInUser === 'distributor' && selectedSidebarKey === 'home');

    return sideBarList?.map((prop, key) => {
      return (
        <>
          {isShowPrincipalDropDown && key === 0 && (
            <PrincipalSelectionDropDownButton
              dt_tour_ref={tourRefs.dt_principal_selection}
            />
          )}
          <ProtectedTouchableOpacity
            key={key}
            style={{ marginHorizontal: 0, marginTop: 0 }}
            onPress={() => handleSideBarEntityClick(prop)}
            children={renderSideBarButton(prop, isPrincipalsSelected)}
            // permissions={prop.permissions}
          ></ProtectedTouchableOpacity>
        </>
      );
    });
  };

  return (
    <View
      style={[
        styles.sideBar,
        {
          backgroundColor: theme.sideBar.background2,
        },
      ]}
      nativeID="seller-sidebar-right"
    >
      <ScrollView style={{}} showsVerticalScrollIndicator={false}>
        {renderAppSideBar()}
      </ScrollView>

      <PoweredBy />
    </View>
  );
};

const styles = StyleSheet.create({
  sideBar: {
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomRightRadius: 4,
    marginLeft: 0,
    flex: 0.07,
    minWidth: 70,
    maxWidth: 70,
    paddingTop: 10,
    paddingBottom: 15,
  },
  sideBarBottom: {
    justifyContent: 'flex-end',
    marginBottom: 15,
    alignItems: 'center',
    height: '25%',
  },
});
