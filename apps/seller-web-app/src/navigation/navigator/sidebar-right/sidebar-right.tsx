/* eslint-disable react/jsx-no-useless-fragment */
import { ProtectedTouchableOpacity } from '@zonofi/seller-components';
import {
  clearAppliedFilter,
  dispatch,
  updateSearchActive,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { colors, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { SvgUri } from 'react-native-svg';
import { useNavigate } from 'react-router-dom';
import PrincipalSelectionDropDownButton from './sidebar-right-map/principal-selection-deopdown-button/principal-selection-dropdown-button';
import { sidebarRightMap } from './sidebar-right-map/sidebar-right-map';

type Props = {};

const SidebarRight = (props: Props) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();
  const navigate = useNavigate();

  const renderAppSideBar = () => {
    const list = sidebarRightMap(loggedInUser);
    const sideBarList = list.principals;

    const handleSideBarEntityClick = (prop) => {
      if (!prop.disable) {
        navigate(prop.path);
      }
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };

    const renderSideBarButton = (
      displayText: string,
      Icon: string,
      iconHighlightPaths: Array<string>,
      key: number
    ) => {
      const isHighlighted = key === 3 ?? true;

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
                source={{ uri: Icon }}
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
    const isPrincipalsSelected = true;

    return sideBarList.map((prop, key) => {
      return (
        <>
          {isPrincipalsSelected && key === 0 && (
            <PrincipalSelectionDropDownButton />
          )}
          <ProtectedTouchableOpacity
            key={key}
            style={{ marginHorizontal: 0, marginTop: 8 }}
            onPress={() => handleSideBarEntityClick(prop)}
            children={renderSideBarButton(
              prop.displayText,
              prop.icon,
              prop.iconHighlightPaths,
              key
            )}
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
