/* eslint-disable react/jsx-no-useless-fragment */
import { ProtectedTouchableOpacity } from '@zonofi/seller-components';
import {
  clearAppliedFilter,
  dispatch,
  getSelectedPrincipalAccount,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { colors, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { SvgUri } from 'react-native-svg';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGetSelectedSidebarKey } from '../helpers/get-selected-sidebar-key';
import { sideBarLeft } from '../sidebar-left/sidebar-left-list/sidebar-left';
import PrincipalSelectionDropDownButton from './sidebar-right-map/principal-selection-deopdown-button/principal-selection-dropdown-button';
import { SidebarRightItem } from './sidebar-right-map/sidebar-right-customer-map';
import { sidebarRightMap } from './sidebar-right-map/sidebar-right-map';

type Props = {};

const SidebarRight = (props: Props) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const selectedSidebarKey = useGetSelectedSidebarKey();

  const renderAppSideBar = () => {
    const list = sidebarRightMap(loggedInUser);

    const sideBarList = list[selectedSidebarKey];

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
    };

    const renderSideBarButton = (sidebarData: SidebarRightItem) => {
      let isHighlighted = false;
      const currentPath = location.pathname;

      const { icon, path, pathMethod, displayText } = sidebarData;
      if (
        pathMethod &&
        currentPath.includes(pathMethod(selectedPrincipalName))
      ) {
        isHighlighted = true;
      }

      if (path && currentPath.includes(path)) {
        isHighlighted = true;
      }

      console.log(
        isHighlighted,
        sidebarData,
        currentPath.includes(path),
        'this is a test'
      );

      return (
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
                width: 65,
                // backgroundColor: isHighlighted
                //   ? theme.sideBar.background2
                //   : 'transparent',
                // backgroundColor:
                //   currentPath.includes(path) ||
                //   currentPath.includes(sideHighlightPathKey)
                //     ? theme.sideBar.foreground
                //     : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 8,
              },
              { borderTopLeftRadius: 12, borderBottomLeftRadius: 12 },
            ]}
          >
            <View>
              <Image
                source={{ uri: icon }}
                style={{
                  alignSelf: 'center',
                  padding: 3,
                  height: 24,
                  width: 24,
                  overlayColor: isHighlighted
                    ? colors.royalOrange.color
                    : undefined,
                }}
              />
              <Text
                style={{
                  color: isHighlighted
                    ? colors.royalOrange.color
                    : theme.opacity.primary,
                  textAlign: 'center',
                  fontSize: 10,
                  ...theme.fontConfig.bold,
                }}
              >
                {displayText}
              </Text>
            </View>
          </View>
          {isHighlighted && (
            // currentPath.includes(path)
            // &&
            <View
              style={{
                width: 6,
                backgroundColor: colors.royalOrange.color,
                height: '100%',
              }}
            />
          )}
        </View>
      );
    };

    const isPrincipalsSelected = selectedSidebarKey === 'principals';

    return sideBarList?.map((prop, key) => {
      return (
        <>
          {isPrincipalsSelected && key === 0 && (
            <PrincipalSelectionDropDownButton />
          )}
          <ProtectedTouchableOpacity
            key={key}
            style={{ marginHorizontal: 0, marginTop: 8 }}
            onPress={() => handleSideBarEntityClick(prop)}
            children={renderSideBarButton(prop)}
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
          minWidth: 65,
          maxWidth: 65,
        },
      ]}
    >
      <ScrollView
        style={{ height: '75%' }}
        showsVerticalScrollIndicator={false}
      >
        {renderAppSideBar()}
      </ScrollView>
    </View>
  );
};

export default SidebarRight;

const styles = StyleSheet.create({
  sideBar: {
    justifyContent: 'space-between',
    paddingTop: 20,
    alignItems: 'center',
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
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
