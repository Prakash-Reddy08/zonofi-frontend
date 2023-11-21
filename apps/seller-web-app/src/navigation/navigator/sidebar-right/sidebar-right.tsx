/* eslint-disable react/jsx-no-useless-fragment */
import { ProtectedTouchableOpacity } from '@zonofi/seller-components';
import {
  clearAppliedFilter,
  dispatch,
  getKycStatus,
  getSelectedPrincipalAccount,
  getWorkspace,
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
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useRef, useEffect, useState } from 'react';
import { Image, StyleSheet, View, Text, Animated } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { SvgUri } from 'react-native-svg';
import { Hoverable } from 'react-native-web-hover';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGetSelectedSidebarKey } from '../helpers/get-selected-sidebar-key';
import { sideBarLeft } from '../sidebar-left/sidebar-left-list/sidebar-left';
import PrincipalSelectionDropDownButton from './sidebar-right-map/principal-selection-deopdown-button/principal-selection-dropdown-button';
import { SidebarRightItem } from './sidebar-right-map/sidebar-right-customer-map';
import { sidebarRightMap } from './sidebar-right-map/sidebar-right-map';
import { DtTourSidebarRightRefs } from '../base-layout/base-layout-new';
import _ from 'lodash';

interface SideBarRightProps {
  tourRefs: DtTourSidebarRightRefs;
}

export const SidebarRight: React.FC<SideBarRightProps> = ({ tourRefs }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state;

  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const selectedSidebarKey = useGetSelectedSidebarKey();
  const workspace = useAppSelector(getWorkspace);
  const slideAnim = useRef(new Animated.Value(0)).current;

  const kycStatus = useAppSelector(getKycStatus);
  const connectedPOD = useGetConnectedPOD();
  const isApproved = kycStatus === 'APPROVED';

  const animations = () => {
    if (_.isUndefined(selectedSidebarKey) || selectedSidebarKey === 'home') {
      Animated.timing(slideAnim, {
        toValue: -70, // Slide to the left by 70 units
        duration: 210,
        useNativeDriver: true,
      }).start();
    } else {
      if (
        state?.prevRoute?.includes('home') &&
        location?.pathname?.includes('products')
      ) {
        Animated.timing(slideAnim, {
          toValue: 70, // center
          duration: 250,
          useNativeDriver: true,
        }).start();
      } else {
        Animated.timing(slideAnim, {
          toValue: 0, // center
          duration:
            state?.prevRoute?.includes('principal') ||
            state?.prevRoute?.includes('products')
              ? 0
              : 200,
          useNativeDriver: true,
        }).start();
      }
    }
  };
  useEffect(() => {
    animations();
  }, [selectedSidebarKey, state?.prevRoute]);

  const getFilteredSideBarKey = (settings: SidebarRightItem[]) => {
    return settings?.filter((item) => {
      if (item?.displayText === 'GST Portal') {
        return workspace?.isSeller && item;
      } else if (item?.displayText === 'Payments') {
        return isApproved && item;
      } else if (item?.displayText === 'Import History') {
        return connectedPOD.pod !== 'pharmConnect' && item;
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
        navigate(prop.path, { state: { prevRoute: location.pathname } });
      }
      if (prop.pathMethod) {
        navigate(prop.pathMethod(selectedPrincipalName), {
          state: { prevRoute: location.pathname },
        });
      }
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };

    const renderSideBarButton = (
      sidebarData: SidebarRightItem,
      isPrincipalsSelected
    ) => {
      let isHighlighted = false;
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
              <View
                style={[
                  {
                    width: 70,
                    backgroundColor: hovered ? '#ffffff33' : 'transparent',
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingVertical: 10,
                    borderRadius: 4,
                  },
                ]}
              >
                <CustomSvg
                  colors={
                    isHighlighted
                      ? { fill: colors.royalOrange.color }
                      : { fill: theme.primary }
                  }
                  width={24}
                  height={24}
                  svg={icon}
                />
                <Text
                  style={{
                    color: isHighlighted
                      ? colors.royalOrange.color
                      : theme.opacity.primary,
                    textAlign: 'center',
                    fontSize: 12,
                    ...theme.fontConfig.semiBold,
                  }}
                >
                  {displayText}
                </Text>
              </View>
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

    return sideBarList?.map((prop, key) => {
      return (
        <>
          {isPrincipalsSelected && key === 0 && (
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
    <>
      <Animated.View
        style={[
          styles.sideBar,
          {
            transform: [
              {
                translateX: slideAnim,
              },
            ],
            backgroundColor: theme.sideBar.background2,
            minWidth: 70,
            maxWidth: 70,
            paddingTop: 10,
            paddingBottom: 10,
            zIndex: -1,
            marginLeft:
              state?.prevRoute?.includes('home') &&
              location?.pathname?.includes('products')
                ? -70
                : 0,
          },
        ]}
      >
        <ScrollView
          style={{}}
          showsVerticalScrollIndicator={false}
        >
          {renderAppSideBar()}
        </ScrollView>
      </Animated.View>
      <View
        style={{
          width:
            state?.prevRoute?.includes('home') &&
            location?.pathname?.includes('products')
              ? 70
              : 0,
          height: '100%',
          zIndex: -2,
        }}
      />
    </>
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
