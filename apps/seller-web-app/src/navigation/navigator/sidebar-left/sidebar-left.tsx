/* eslint-disable react/jsx-no-useless-fragment */
import { rotate, transformOrigin } from '@shopify/react-native-skia';
import {
  CustomAvatar,
  ProtectedTouchableOpacity,
  Tooltip,
} from '@zonofi/seller-components';
import {
  clearAppliedFilter,
  clearSession,
  dispatch,
  getAllWorkspaces,
  getCurrentWorkspaceId,
  getIsLoggedInOnBehalf,
  getSelectedPrincipalAccount,
  getUserData,
  removeEvents,
  selectWorkspace,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { colors, imageTitle, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { truncate } from 'fs/promises';
import React, {
  MutableRefObject,
  useContext,
  useEffect,
  useRef,
  useState,
  useLayoutEffect,
} from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Animated,
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGetSelectedSidebarKey } from '../helpers/get-selected-sidebar-key';
import { sideBarLeft } from './sidebar-left-list/sidebar-left';
import { DtTourSidebarLeftRefs } from '../base-layout/base-layout-new';
import { sideBar } from '../sidebar/sideBar';
import _ from 'lodash';

interface SideBarLeftProps {
  tourRefs: DtTourSidebarLeftRefs;
}

interface SideBarButtonProps {
  displayText: string;
  icon: string;
  iconHighlightPaths: string[];
  key: any;
  path?: any;
  dynamicPath?: any;
  dynamicIconHighlightPaths?: any;
  ref?: MutableRefObject<any>;
}

const WorkspaceList = () => {
  const workspaces = getAllWorkspaces();
  const workspaceId = getCurrentWorkspaceId();
  const user = useAppSelector(getUserData);
  const isLoggedInOnBehalf = useAppSelector(getIsLoggedInOnBehalf);

  return (
    <>
      {workspaces?.map((workspace, key) => {
        return (
          <TouchableOpacity
            key={key}
            style={{
              justifyContent: 'center',
              marginTop: 15,
            }}
            onPress={() => {
              dispatch(selectWorkspace(workspace));
              dispatch(clearSession());
              dispatch(removeEvents());
            }}
            disabled={workspaces.length < 2}
          >
            <CustomAvatar
              style={{
                opacity: workspaceId === workspace.id ? 1 : 0.5,
                width: 40,
                height: 40,
                borderRadius: 20,
                justifyContent: 'center',
                alignItems: 'center',
              }}
              userName={user.firstName}
              source={workspace?.profilePic ?? ''}
              skipDownload={true}
              title={imageTitle(user.firstName, 1)}
              titleStyle={{
                fontSize: 28,
                alignSelf: 'center',
                fontFamily: 'Fira Sans, sans-serif',
                fontWeight: '900',
              }}
            />
          </TouchableOpacity>
        );
      })}
    </>
  );
};

export const SideBarLeft: React.FC<SideBarLeftProps> = ({ tourRefs }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const selectedSideBarKey = useGetSelectedSidebarKey();
  const paddingVertical = useRef(new Animated.Value(8)).current; // Initial paddingVertical is 8

  useLayoutEffect(() => {
    Animated.timing(paddingVertical, {
      toValue: 20,
      duration: 80,
      useNativeDriver: false,
    }).start();
  }, [location?.pathname]);

  const renderAppSideBar = () => {
    const sideBarList = sideBarLeft(loggedInUser, tourRefs);

    const handleSideBarEntityClick = (prop) => {
      if (!prop.disable && prop?.dynamicPath) {
        navigate(prop.dynamicPath(selectedPrincipalName), {
          state: { prevRoute: location.pathname },
        });
      } else if (!prop.disable) {
        navigate(prop.path, { state: { prevRoute: location.pathname } });
      }
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };

    const renderSideBarButton = ({
      displayText,
      icon,
      iconHighlightPaths,
      key,
      path,
      dynamicIconHighlightPaths,
      ref,
    }: SideBarButtonProps) => {
      let isHighlighted = false;
      //@ts-ignore
      if (selectedSideBarKey === 'principals' && key === 'principals') {
        isHighlighted = true;
      }

      if (selectedSideBarKey === 'sales' && key === 'sales') {
        isHighlighted = true;
      }

      if (
        iconHighlightPaths &&
        iconHighlightPaths.includes(location.pathname)
      ) {
        isHighlighted = true;
      }

      if (dynamicIconHighlightPaths) {
        const highlightedPathList = dynamicIconHighlightPaths.map((item) =>
          item(selectedPrincipalName)
        );
        if (highlightedPathList.includes(location.pathname))
          isHighlighted = true;
      }
      if (displayText === '' && location.pathname?.includes('home')) {
        isHighlighted = true;
      }

      const isHome =
        path?.includes('home') && displayText !== 'Principals' && isHighlighted;

      return (
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            flex: 1,
          }}
        >
          <Animated.View
            style={[
              {
                width: 48,
                backgroundColor:
                  isHighlighted && displayText !== ''
                    ? theme.sideBar.background2
                    : 'transparent',
                // backgroundColor:
                //   currentPath.includes(path) ||
                //   currentPath.includes(sideHighlightPathKey)
                //     ? theme.sideBar.foreground
                //     : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical:
                  isHighlighted && displayText !== '' ? paddingVertical : 8,
              },
              { borderTopLeftRadius: 12, borderBottomLeftRadius: 12 },
            ]}
          >
            <View style={{ alignItems: 'center' }} ref={ref}>
              {isHome ? (
                <LinearGradient
                  colors={['#f08a00', '#ffc474']}
                  start={{ y: 1.0, x: 0.0 }}
                  end={{ y: 0.0, x: 0.0 }}
                  style={styles.linearGradient}
                >
                  <Image
                    source={{
                      uri: icon,
                    }}
                    style={{
                      alignSelf: 'center',
                      padding: 0,
                      marginBottom: 0,
                      height: 24,
                      width: 24,
                    }}
                  />
                </LinearGradient>
              ) : (
                <View
                  style={{
                    marginTop: displayText === '' ? 8 : 0,
                    marginBottom: displayText === '' ? 3 : 0,
                  }}
                >
                  <Image
                    source={{
                      uri: icon,
                    }}
                    style={{
                      alignSelf: 'center',
                      padding: 3,
                      marginBottom: 5,
                      height: 24,
                      width: 24,
                    }}
                  />
                </View>
              )}

              {isHighlighted && (
                <div
                  style={{
                    color: theme.primary,
                    textAlign: 'center',
                    fontSize: 12,
                    writingMode: 'vertical-lr',
                    transform: 'rotate(180deg)',
                    ...theme.fontConfig.semiBold,
                  }}
                >
                  {/* <Text
                // id={`sidebarDisplayText${key}`}
                style={{
                  color: theme.opacity.primary,
                  textAlign: 'center',
                  // transform: 'rotate(-90deg)',
                  fontSize: 10,
                  ...theme.fontConfig.bold,
                  // paddingRight: 20,
                }}
                // style={[
                //   {
                //     color: theme.opacity.primary,
                //     textAlign: 'center',

                //     transform: [{ rotate: '-90deg' }],
                //   },
                //   { fontSize: 10, ...theme.fontConfig.bold },
                // ]}
              > */}
                  {displayText}
                  {/* </Text> */}
                </div>
              )}
            </View>
          </Animated.View>
        </View>
      );
    };

    return sideBarList.map((prop, key) => {
      return (
        <>
          <ProtectedTouchableOpacity
            key={key}
            style={{ marginHorizontal: 0, marginTop: 8 }}
            onPress={() => handleSideBarEntityClick(prop)}
            children={renderSideBarButton({
              displayText: prop.displayText,
              icon: prop.icon,
              iconHighlightPaths: prop.iconHighlightPaths,
              key: prop.key,
              path: prop.path,
              dynamicIconHighlightPaths: prop.dynamicIconHighlightPaths,
              ref: prop.tourRef,
            })}
            // permissions={prop.permissions}
          ></ProtectedTouchableOpacity>
        </>
      );
    });
  };
  const currentTheme = useContext(ThemeContext);
  const currPath = location.pathname;

  const currentPath = currPath;

  const screensList = sideBar(loggedInUser, 'pharmconnect');

  const renderAppSidebarOld = () => {
    const { theme } = currentTheme;

    let currPath = window.location.pathname;
    if (currPath === '/login' || !!_.isUndefined(currPath)) {
      currPath = 'home';
    }

    const renderSideBarButton = (
      path: string,
      name: string,
      icon: string,
      sideHighlightPathKey?: string
    ) => {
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
                width: 60,
                backgroundColor:
                  currentPath.includes(path) ||
                  currentPath.includes(sideHighlightPathKey)
                    ? theme.sideBar.foreground
                    : 'transparent',
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 8,
              },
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
                }}
              />
              <Text
                style={[
                  {
                    color: theme.opacity.primary,
                    textAlign: 'center',
                  },

                  { fontSize: 10, ...theme.fontConfig.bold },
                ]}
              >
                {name}
              </Text>
            </View>
          </View>
          {currentPath.includes(path) && (
            <View
              style={{
                width: 4,
                backgroundColor: colors.royalOrange.color,
                height: '100%',
              }}
            />
          )}
        </View>
      );
    };

    const handleSideBarEntityClick = (prop) => {
      if (!prop.disable) {
        navigate(prop.path, { state: { prevRoute: location.pathname } });
      }
      dispatch(clearAppliedFilter());
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
    };

    return screensList.map((prop, key) => {
      return (
        <ProtectedTouchableOpacity
          key={key}
          style={{ marginHorizontal: 0, marginTop: 8 }}
          onPress={() => handleSideBarEntityClick(prop)}
          children={renderSideBarButton(
            prop.path,
            prop.name,
            prop.icon,
            prop.sideHighlightPathKey
          )}
          permissions={prop.permissions}
        ></ProtectedTouchableOpacity>
      );
    });
  };

  return (
    <View
      style={[
        ['support', 'super-admin'].includes(loggedInUser)
          ? styles.sideBar2
          : styles.sideBar,
        {
          backgroundColor: ['support', 'super-admin'].includes(loggedInUser)
            ? theme.sideBar.background2
            : theme.sideBar.background,
          minWidth:
            loggedInUser === 'support' || loggedInUser === 'super-admin'
              ? 65
              : 48,
          maxWidth:
            loggedInUser === 'support' || loggedInUser === 'super-admin'
              ? 65
              : 48,
        },
      ]}
    >
      <ScrollView
        style={{ height: '75%' }}
        showsVerticalScrollIndicator={false}
      >
        {loggedInUser === 'support' || loggedInUser === 'super-admin'
          ? renderAppSidebarOld()
          : renderAppSideBar()}
      </ScrollView>
      {['super-admin', 'support'].includes(loggedInUser) && (
        <img src={SHARED_SVGS.brandLogoWhite} style={{ width: 55 }} />
      )}

      {!['super-admin', 'support'].includes(loggedInUser) && (
        <View style={styles.sideBarBottom}>
          <WorkspaceList />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  sideBar: {
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 4,
    marginLeft: 0,
    flex: 0.07,
    minWidth: 70,
    maxWidth: 70,
  },
  sideBar2: {
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    // marginLeft: 0,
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
  linearGradient: {
    height: 40,
    width: 40,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
