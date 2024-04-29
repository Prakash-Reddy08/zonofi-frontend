/* eslint-disable react/jsx-no-useless-fragment */
import {
  clearAppliedFilter,
  clearSession,
  dispatch,
  getWorkspaces,
  getBrowseProductsStatus,
  getWorkspaceId,
  getLinkedWorkspaces,
  getUser,
  getUserData,
  removeEvents,
  selectWorkspace,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, imageTitle } from '@zonofi/shared';
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { sideBar } from './sidebar/sideBar';
import _ from 'lodash';
import {
  ConfigSettingsHeader,
  CustomAvatar,
  PrincipalHeaderNew,
  SalesSettingsHeader,
  Tooltip,
} from '@zonofi/seller-components';
import { useNavigate } from 'react-router-dom';
import {
  useGetConnectedPOD,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import { ProtectedTouchableOpacity } from '@zonofi/seller-design-system';

export interface BaseLayoutProps {
  component: any;
  header?: boolean;
  salesHeader?: boolean;
  settingsHeader?: boolean;
  configSettingsHeader?: boolean;
}

const WorkspaceList = () => {
  const workspaces = useAppSelector(getWorkspaces);
  const workspaceId = useAppSelector(getWorkspaceId);
  const user = useAppSelector(getUserData);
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

const RenderAppSidebar = (navigate) => {
  const user = getUser();
  const loggedInUser = useGetLoggedInUserType();
  const connectedPOD = useGetConnectedPOD();
  // const isCfa = user?.inviteUserType === 'CFA';

  const isCfa = loggedInUser !== 'distributor'; /// NEED TO IMPROVE NAMING HERE

  const screensList = sideBar(loggedInUser, connectedPOD.pod);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  let currPath = window.location.pathname;
  if (currPath === '/login' || !!_.isUndefined(currPath)) {
    currPath = 'home';
  }

  const [currentPath, setCurrentPath] = useState(currPath);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const loggedInUserType = useGetLoggedInUserType();

  const renderSideBarButton = (
    path: string,
    name: string,
    icon: string,
    sideHighlightPathKey?: string
  ) => {
    if (path === 'sales' && loggedInUserType === 'distributor') return null;
    if (path === 'principal' && loggedInUserType === 'principal') return null;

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
              width: isCfa ? 60 : 60,
              backgroundColor:
                currentPath.includes(path) ||
                currentPath.includes(sideHighlightPathKey)
                  ? theme.sideBar.foreground
                  : 'transparent',
              justifyContent: 'center',
              alignItems: 'center',
              paddingVertical: 8,
            },
            !isCfa && { borderRadius: 6 },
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
                isCfa
                  ? { fontSize: 10, ...theme.fontConfig.bold }
                  : { fontSize: 12, ...theme.fontConfig.regular },
              ]}
            >
              {name}
            </Text>
          </View>
        </View>
        {isCfa && currentPath.includes(path) && (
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
    if (
      prop?.path === 'payments'
      // || prop?.path === 'communication'
    ) {
      // dispatch(updateIsZonoMoneyState(true));
    }
    if (!prop.disable) {
      navigate(prop.path);
    }
    dispatch(clearAppliedFilter());
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false));
  };
  const isBrowseProducts = useAppSelector(getBrowseProductsStatus);

  useEffect(() => {
    if (isBrowseProducts) {
      setCurrentPath('principal');
    } else {
      setCurrentPath(currPath);
    }
  }, [currPath, isBrowseProducts]);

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
      />
    );
  });
};

const BaseLayout: React.FC<BaseLayoutProps> = ({
  component,
  header,
  salesHeader,
  settingsHeader,
  configSettingsHeader,
}) => {
  const currentTheme = useContext(ThemeContext);
  const navigate = useNavigate();
  const scrollViewRef = useRef<ScrollView>(null);
  const [showScrollArrow, setShowScrollArrow] = useState(false);
  const [scrolledToEnd, setScrolledToEnd] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();

  const { theme } = currentTheme;
  function getWindowHeight() {
    return window.innerHeight;
  }

  useEffect(() => {
    if (
      getWindowHeight() < 950 &&
      (loggedInUserType === 'principal' || loggedInUserType === 'cfa')
    ) {
      setShowScrollArrow(true);
    }
  }, []);

  return (
    <LinearGradient
      style={{ display: 'flex', flexDirection: 'row', flex: 1 }}
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
    >
      <View
        style={[
          styles.sideBar,
          {
            backgroundColor: theme.sideBar.background,
            minWidth: 65,
            maxWidth: 65,
          },
        ]}
      >
        <ScrollView
          ref={scrollViewRef}
          style={{ height: '75%' }}
          showsVerticalScrollIndicator={false}
        >
          {RenderAppSidebar(navigate)}
        </ScrollView>

        {showScrollArrow && (
          <TouchableOpacity
            style={{
              paddingTop: 12,
              borderRadius: 4,
            }}
            onPress={() => {
              if (scrollViewRef.current && !scrolledToEnd) {
                scrollViewRef.current.scrollToEnd();
                setScrolledToEnd(true);
              } else if (scrollViewRef.current) {
                scrollViewRef.current.scrollTo({ y: 0, animated: true });
                setScrolledToEnd(false);
              }
            }}
          >
            <Icon
              type="font-awesome"
              name={scrolledToEnd ? 'chevron-up' : 'chevron-down'}
              size={10}
              color="#fff"
            />
          </TouchableOpacity>
        )}

        {/* Non native approach/web approach */}
        {/* <div
          style={{
            height: '70%',
            width: '100%',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'stretch',
              position: 'relative',
              height: '100%',
              width: '100%',
              overflow: 'overlay',
              paddingRight: 10
            }}
          >
            {RenderAppSidebar(navigate)}
          </div>
        </div> */}
        <View style={styles.sideBarBottom}>
          <Tooltip disabled={false} />
          <WorkspaceList />
        </View>
      </View>
      <View style={{ flex: 1 }}>
        {header && !configSettingsHeader && <PrincipalHeaderNew />}
        {salesHeader && !configSettingsHeader && null}
        {settingsHeader && !configSettingsHeader && <SalesSettingsHeader />}
        {configSettingsHeader && <ConfigSettingsHeader />}
        {component}
      </View>
    </LinearGradient>
  );
};

export default BaseLayout;

const styles = StyleSheet.create({
  sideBar: {
    justifyContent: 'space-between',
    paddingTop: 20,
    alignItems: 'center',
    borderRadius: 4,
    marginVertical: 8,
    marginLeft: 10,
    flex: 0.07,
  },
  sideBarBottom: {
    justifyContent: 'flex-end',
    marginBottom: 15,
    alignItems: 'center',
    height: '25%',
  },
});
