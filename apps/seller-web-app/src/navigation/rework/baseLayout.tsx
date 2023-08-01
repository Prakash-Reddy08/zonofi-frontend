/* eslint-disable react/jsx-no-useless-fragment */
import {
  clearAppliedFilter,
  clearSession,
  dispatch,
  getAllWorkspaces,
  getBrowseProductsStatus,
  getCurrentWorkspaceId,
  getHeaderVisibleState,
  getLinkedWorkspaces,
  getUser,
  removeEvents,
  selectWorkspace,
  updateIsZonoMoneyState,
  updateSearchActive,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, imageTitle } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { TouchableOpacity, Text, View, Image, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { sideBar } from './sidebar/sideBar';
import _ from 'lodash';
import {
  CustomAvatar,
  PrincipalHeaderNew,
  Tooltip,
} from '@zonofi/seller-components';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

export interface BaseLayoutProps {
  component: any;
  header?: boolean;
}

const WorkspaceList = () => {
  const workspaces = getAllWorkspaces();
  const workspaceId = getCurrentWorkspaceId();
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
              userName={workspace.spaceName}
              source={workspace?.profilePic ?? ''}
              skipDownload={true}
              title={imageTitle(workspace.spaceName, 1)}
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
  const isCfa = user?.inviteUserType === 'CFA';
  const loggedInUser = useGetLoggedInUserType();

  const screensList = sideBar(loggedInUser);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  //   let currPath = !_.isUndefined(route?.params?.screen)
  //     ? route?.params?.screen
  //     : window.location.pathname;
  let currPath = window.location.pathname;
  if (currPath === '/login' || !!_.isUndefined(currPath)) {
    currPath = 'home';
  }
  const hideFromLeftWhenIsInZonoMoney = ['invites'];
  //   screens = isInZonoMoney
  //     ? screens.filter((s) => !hideFromLeftWhenIsInZonoMoney.includes(s.path))
  //     : screens;

  const [currentPath, setCurrentPath] = useState(currPath);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);

  const renderSideBarButton = (
    path: string,
    name: string,
    icon: string,
    sideHighlightPathKey?: string
  ) => {
    if (path === 'sales' && !_.isEmpty(linkedWorkSpaces)) return null;
    if (path === 'principal' && _.isEmpty(linkedWorkSpaces)) return null;
    console.log(
      currentPath.includes(sideHighlightPathKey),
      sideHighlightPathKey,
      currentPath,
      path,
      'side bar highlight debug'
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
      <TouchableOpacity
        key={key}
        style={{ marginTop: 8 }}
        onPress={() => handleSideBarEntityClick(prop)}
      >
        {renderSideBarButton(
          prop.path,
          prop.name,
          prop.icon,
          prop.sideHighlightPathKey
        )}
      </TouchableOpacity>
    );
  });
};

const BaseLayout: React.FC<BaseLayoutProps> = ({ component, header }) => {
  const currentTheme = useContext(ThemeContext);
  const user = getUser();
  const navigate = useNavigate();

  const { theme } = currentTheme;
  const isCfa = user?.inviteUserType === 'CFA';
  const headerState = useAppSelector(getHeaderVisibleState);

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'row',
        // width: '100vw',
      }}
    >
      <LinearGradient
        style={{ flex: 1 }}
        colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      >
        <View
          style={{
            flexDirection: 'row',
            flex: 1,
          }}
        >
          <View
            style={[
              styles.sideBar,
              {
                backgroundColor: theme.sideBar.background,
                minWidth: isCfa ? 65 : 65,
                maxWidth: 65,
              },
            ]}
          >
            <View>{RenderAppSidebar(navigate)}</View>
            <View style={styles.sideBarBottom}>
              <Tooltip disabled={useGetLoggedInUserType() === 'cfa'} />
              <WorkspaceList />
            </View>
          </View>

          <View
            style={{
              flexGrow: 1,
              // width: '100%',
              backgroundColor: 'black',
            }}
          >
            {header && headerState && <PrincipalHeaderNew />}
            {component}
          </View>
        </View>
      </LinearGradient>
    </View>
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
    justifyContent: 'center',
    marginBottom: 15,
    alignItems: 'center',
  },
});
