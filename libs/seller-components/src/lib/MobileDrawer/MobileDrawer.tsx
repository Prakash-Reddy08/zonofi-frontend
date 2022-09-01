import React from 'react';
import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import {
  CommonActions,
  DrawerActions,
  useLinkBuilder,
  useLinkTo,
} from '@react-navigation/native';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';

import { dispatch } from '../../App';
import CustomAvatar from '../../Common/Components/CustomAvatar';
import { isWeb } from '../../Common/Utils/config';
import { imageTitle } from '../../Common/Utils/image';
import { workspacesOperations } from '../../State/Ducks/Workspaces';
import { sessionOperations } from '../../State/Ducks/Session';
// import codePush from 'react-native-code-push';

const isWebPlatform = isWeb();

export default ({ workspaceTitle, ...drawerProps }) => {
  const theme = useTheme() as any;
  const { fonts } = theme;
  // const newProps = {...rest, state: newState}
  const buildLink = useLinkBuilder();

  const {
    state,
    navigation,
    descriptors,
    activeTintColor,
    inactiveTintColor,
    activeBackgroundColor,
    inactiveBackgroundColor,
    workspaces,
    workspaceId,
    itemStyle,
    sessionData,
    userfirstName,
    mobile
  } = drawerProps;

  let title = workspaceTitle.split(' ').join('');

  const renderAddWorkSpaceIcon = () => {
    return (
      <TouchableOpacity
        style={styles.addIconView}
        onPress={() => {
          dispatch(
            sessionOperations.writeSessionData({
              param: 'isWorkspaceCreationFlowInApp',
              value: true,
            }),
          );
          setTimeout(() => {
            // linkTo('/workspace/create/form');
            navigation.navigate('CreateWorkspace');
          }, 0);
        }}>
        <Text style={styles.addIcon}>+</Text>
      </TouchableOpacity>
    );
  };

  const renderFetchDataKeys = () => {
    let dataMap = {
      isEventsFetching: 'Events',
      isWorkspaceFetching: 'Workspace',
      isLedgerFetching: 'Ledger',
    };
    return (
      <>
        {Object.keys(sessionData)
          .filter((item) => !!dataMap[item])
          .map((item, index) => {
            return (
              <Text style={styles.subtitle}>
                {`${dataMap[item]}`} {`${sessionData[item]}`}
              </Text>
            );
          })}
      </>
    );
  };

  const renderWorkspaces = () => {
    return (
      <View style={styles.workspacesView}>
        {workspaces.map(({ id, spaceName, profilePic = '' }) => {
          return (
            <View
              key={id}
              style={{
                opacity: workspaceId === id ? 1 : 0.5,
              }}>
              <TouchableOpacity
                style={styles.workspaceIconView}
                onPress={() =>
                  dispatch(workspacesOperations.switchWorkspace(id))
                }>
                <CustomAvatar
                  style={styles.workspaceIconStyle}
                  userName={spaceName}
                  source={profilePic}
                  title={imageTitle(spaceName)}
                  titleStyle={[fonts.bold, styles.avatarTextStyle]}
                />
              </TouchableOpacity>
            </View>
          );
        })}
        {renderAddWorkSpaceIcon()}
      </View>
    );
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: '#21222b', flexDirection: 'row' }}>
      <View style={styles.workspacesColumn}>{renderWorkspaces()}</View>
      <View style={styles.contentColumn}>
        <View style={styles.container}>
          <Text style={styles.title}>

            {workspaceTitle}
            {userfirstName == workspaceTitle ? "" : "/"}
            {userfirstName == workspaceTitle ? "" : userfirstName}

          </Text>
          <Text style={styles.subtitle} >+{mobile?.slice(1)}</Text>
          <Text style={styles.subtitle}>zonoapp.com/{title.toLowerCase()}</Text>
          {/** TODO: Add dynamic value */}
          {renderFetchDataKeys()}

          <View style={styles.border} />
          <DrawerContentScrollView {...drawerProps}>
            {state.routes.map((route, i) => {
              if (route.name === 'App') return;
              const focused = i === state.index;
              const { title, drawerLabel, drawerIcon } = descriptors[
                route.key
              ].options;

              return (
                <>
                  {route.name === 'Preferences' && (
                    <View style={styles.divider}></View>
                  )}
                  {route.name !== 'Logout' ? (
                    <DrawerItem
                      key={route.key}
                      label={
                        drawerLabel !== undefined
                          ? drawerLabel
                          : title !== undefined
                            ? title
                            : route.name
                      }
                      icon={drawerIcon}
                      // focused={focused}
                      activeTintColor={activeTintColor}
                      inactiveTintColor={inactiveTintColor}
                      // activeBackgroundColor={activeBackgroundColor}
                      // inactiveBackgroundColor={inactiveBackgroundColor}
                      labelStyle={styles.labelStyle}
                      style={itemStyle}
                      to={buildLink(route.name, route.params)}
                      onPress={() => {
                        navigation.dispatch({
                          ...(focused
                            ? DrawerActions.closeDrawer()
                            : CommonActions.navigate(route.name)),
                          target: state.key,
                        });
                      }}
                    />
                  ) : (
                    <DrawerItem
                      key={route.key}
                      label={
                        drawerLabel !== undefined
                          ? drawerLabel
                          : title !== undefined
                            ? title
                            : route.name
                      }
                      icon={drawerIcon}
                      // focused={focused}
                      activeTintColor={activeTintColor}
                      inactiveTintColor={inactiveTintColor}
                      // activeBackgroundColor={activeBackgroundColor}
                      // inactiveBackgroundColor={inactiveBackgroundColor}
                      labelStyle={styles.labelStyle}
                      style={itemStyle}
                      onPress={async () => {
                        dispatch(
                          sessionOperations.writeSessionData({
                            param: 'isLoggedOut',
                            value: true,
                          }),
                        );
                      }}
                    />
                  )}
                </>
              );
            })}
          </DrawerContentScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = EStyleSheet.create({
  workspacesColumn: {
    width: 80,
    backgroundColor: '#2d2f39',
  },
  workspacesView: {
    alignItems: 'center',
    marginTop: 'auto',
  },
  contentColumn: {
    flex: 1,
  },
  container: {
    position: 'absolute',
    bottom: '40rem',
    left: 0,
    right: 0,
    marginLeft: 28,
  },
  title: {
    fontSize: '18rem',
    color: 'white',
    marginLeft: '2rem',
    fontFamily: 'FiraSans-SemiBold',
  },
  subtitle: {
    color: '#a1a3b4',
    fontFamily: 'FiraSans-Regular',
    fontSize: '12rem',
    marginLeft: '5rem',
  },
  border: {
    marginTop: '25rem',
    marginBottom: '10rem',
    borderBottomWidth: 0.5,
    borderBottomColor: '#33383b',
    height: 0,
    marginHorizontal: '8rem',
  },
  divider: {
    marginTop: '15rem',
    marginBottom: '16rem',
    borderBottomWidth: 0.5,
    borderBottomColor: '#33383b',
    height: 0,
    marginHorizontal: '8rem',
  },
  labelStyle: {
    marginLeft: '-20rem',
    marginTop: '0rem',
    fontFamily: 'FiraSans-Regular',
    fontSize: '14rem',
  },
  addIconView: {
    marginBottom: 17,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#34353e',
  },
  addIcon: {
    color: '#fff',
    alignSelf: 'center',
    fontSize: 30,
    marginTop: 5,
  },
  workspaceIconView: {
    marginBottom: 15,
  },
  workspaceIconStyle: {
    width: 52,
    height: 52,
    borderRadius: 26,
  },
  avatarTextStyle: {
    fontSize: 35,
    height: 52,
    marginBottom: 'auto',
    alignSelf: 'center',
    textAlign: 'center',
    textAlignVertical: 'center',
    marginTop: -3,
  },
});
