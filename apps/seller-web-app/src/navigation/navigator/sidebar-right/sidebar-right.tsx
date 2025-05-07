import {
  clearAllMessageData,
  clearAppliedFilter,
  closeChatActionDrawer,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspace,
  updateCurrentChannel,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ALL_ROUTES, CustomSvg, ThemeContext } from '@zonofi/shared';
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
import {
  PoweredBy,
  ProtectedTouchableOpacity,
} from '@zonofi/seller-design-system';
import LinearGradient from 'react-native-linear-gradient';

interface SideBarRightProps {
  tourRefs: DtTourSidebarRightRefs;
}

export const SidebarRight: React.FC<SideBarRightProps> = ({ tourRefs }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const selectedSidebarKey = useGetSelectedSidebarKey();

  const handleSideBarEntityClick = (prop) => {
    console.log('check47', prop)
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
    dispatch(closeChatActionDrawer());
  };

  React.useEffect(() => {
    (window as any).handleSideBarEntityClick = handleSideBarEntityClick
  }, []);


  const renderAppSideBar = () => {
    const obj = sidebarRightMap(loggedInUser);

    const sideBarList = obj[selectedSidebarKey];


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
              {['Orders', 'Ledger','Import'].includes(displayText) && (
                <LinearGradient
                  colors={[
                    'rgba(255,255,255,1)',
                    'rgba(128,130,133,1)',
                    'rgba(255,255,255,1)',
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                  }}
                />
              )}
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
          >
            {renderSideBarButton(prop, isPrincipalsSelected)}
          </ProtectedTouchableOpacity>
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
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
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
