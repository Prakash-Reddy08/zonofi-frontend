import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import {
  dispatch,
  getHierarchyItems,
  getUserData,
  getWorkspace,
  logOut,
  useAppSelector,
  useLogoutMutation,
  useLazyGetHierarchyListQuery,
  useLazyGetUserQuery,
  getSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import { useGetIsUserPermitted, useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { ThemeContext, colors, ALL_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import ProtectedTouchableOpacity from './ProtectedTouchableOpacity/protected-touchable-opacity';
export interface MenuProps {
  disabled?: boolean;
}
const Menu: React.FC<MenuProps> = ({ disabled }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme, toggleTheme } = currentTheme;

  const loggedInUserType = useGetLoggedInUserType();
  const theme1 = useTheme() as any;
  const workspaceData = useAppSelector(getWorkspace);
  const { fonts, fontSize } = theme1;
  const navigate = useNavigate();
  const user = useAppSelector(getUserData);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const userRole = user?.role;
  const [fetchUser, userDetails] = useLazyGetUserQuery();

  const userfirstName = userDetails?.data?.firstName ? userDetails?.data?.firstName : user?.firstName;
  const mobile = user?.mobile;
  const workspaceTitle = workspaceData?.spaceName || '';
  const hierarchyList = getHierarchyItems();
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  const [logout] = useLogoutMutation();
  const isUserAllowedToUpdateTeamMember = useGetIsUserPermitted([
    'team_member_write',
  ]);

  React.useEffect(() => {
    fetchUser({
      includeCFA: true,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId,
    });
  },[])

  React.useEffect(() => {
    if (workspaceData) {
      getHierarchyList({ workspaceId: workspaceData.id });
    }
  }, [workspaceData]);

  const getBackgroundColor = (hovered, theme) =>
    hovered
      ? theme.enableEdit
        ? theme.input.label
        : '#4481B41F'
      : 'transparent';

  const getTextColor = (hovered, theme, colors) =>
    hovered
      ? theme.enableEdit
        ? colors.white.color
        : colors.steelBlue.color
      : theme.text.primary;

  const TabItem = ({
    iconName,
    iconType,
    text,
    onPress,
    disabled,
    permissions = [],
  }) => (
    <Hoverable>
      {({ hovered }) => (
        <ProtectedTouchableOpacity
          permissions={permissions}
          onPress={() => !disabled && onPress()}
          style={[
            styles.tabStyles,
            { backgroundColor: getBackgroundColor(hovered, theme) },
          ]}
        >
          <Icon
            type={iconType}
            name={iconName}
            color={getTextColor(hovered, theme, colors)}
            size={iconType === 'font-awesome5' ? 13 : 20}
            style={styles['iconStyle']}
          />
          <Text
            style={[
              fonts.regular,
              fontSize.p1,
              styles.textStyle,
              { color: getTextColor(hovered, theme, colors) },
            ]}
          >
            {text}
          </Text>
        </ProtectedTouchableOpacity>
      )}
    </Hoverable>
  );

  return (
    <View style={styles['mainView']}>
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme?.menu?.background,
            elevation: 3,
            shadowColor: '#00000029',
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.6,
            shadowRadius: 6,
          },
        ]}
      >
        <View style={{ marginLeft: 14 }}>
          <Text
            style={[
              fonts.semiBold,
              fontSize.p3,
              { color: theme?.text?.primary },
            ]}
          >
            {workspaceTitle}
            {userfirstName === workspaceTitle ? '' : '/'}
            {userfirstName === workspaceTitle ? '' : userfirstName}
          </Text>
          <Text style={[fonts.regular, fontSize.p0, { color: '#a1a3b4' }]}>
            +91 {mobile?.slice(3, mobile?.length)}
          </Text>

          <View style={styles.tag}>
            <Text style={[fonts.regular, { color: '#5E9A75', fontSize: 10 }]}>
              {user?.workspaceRoles?.length > 1 && loggedInUserType === 'cfa'
                ? user.workspaceRoles[0] === 'adm'
                  ? `Admin/${user.workspaceRoles[1]}`
                  : user.workspaceRoles[1]
                : user?.workspaceRoles?.length > 0 &&
                  user.workspaceRoles[0] === 'adm'
                ? 'Admin'
                : user.workspaceRoles[0]}
            </Text>
          </View>
        </View>
        <View
          style={[
            styles['divider'],
            {
              backgroundColor: theme.enableEdit
                ? theme.text.primary
                : '#C9CCD680',
            },
          ]}
        />
        <TabItem
          iconName="user-alt"
          iconType="font-awesome5"
          text="My Account"
          onPress={() => navigate(ALL_ROUTES.FIRM_DETAILS.path)}
          disabled={undefined}
        />

        <TabItem
          iconName="download-box"
          iconType="material-community"
          text="Apps & Concent"
          onPress={() => navigate(ALL_ROUTES.CONFIGURATIONS.path)}
          disabled={undefined}
        />

        <TabItem
          iconName="person-add-alt-1"
          iconType="material"
          text={isUserAllowedToUpdateTeamMember ? 'Manage Teams' : 'Teams'}
          onPress={() => navigate(ALL_ROUTES.TEAM_INVITES_LIST.path)}
          disabled={disabled}
        />
        <TabItem
          iconName="md-settings"
          iconType="ionicon"
          text="Customers Hierarchy"
          onPress={() => {
            if (hierarchyList.length > 0) {
              navigate(ALL_ROUTES.HIERARCHY_LIST.path);
            } else {
              navigate(ALL_ROUTES.HIERARCHY_CREATE.path);
            }
          }}
          disabled={disabled}
        />

        <TabItem
          iconName="file-search"
          iconType="material-community"
          text="Imports"
          onPress={() => navigate(ALL_ROUTES.IMPORTS.path)}
          disabled={disabled}
        />

        {userRole === 'support' && (
          <Hoverable>
            {({ hovered }) => (
              <TouchableOpacity
                onPress={() => {
                  // linkTo('/admin/loginOnBehalf');
                }}
                style={[
                  styles.tabStyles,
                  {
                    backgroundColor: hovered
                      ? theme.enableEdit
                        ? theme.input.label
                        : '#4481B41F'
                      : 'transparent',
                  },
                ]}
              >
                <Icon
                  type="material-community"
                  name="login-variant"
                  color={
                    hovered
                      ? theme.enableEdit
                        ? theme.text.primary
                        : theme.secondary
                      : theme.text.primary
                  }
                  size={15}
                  style={styles['iconStyle']}
                />
                <Text
                  style={[
                    fonts.regular,
                    fontSize.p1,
                    styles.textStyle,
                    {
                      color: hovered
                        ? theme.enableEdit
                          ? colors.white.color
                          : colors.steelBlue.color
                        : theme.text.primary,
                    },
                  ]}
                >
                  Login On Behalf
                </Text>
              </TouchableOpacity>
            )}
          </Hoverable>
        )}
        <View
          style={[
            styles['divider'],
            {
              backgroundColor: theme.enableEdit
                ? theme.text.primary
                : '#C9CCD680',
            },
          ]}
        />
        <TabItem
          iconName={theme.enableEdit ? 'sunny' : 'moon'}
          iconType="ionicon"
          text={theme.enableEdit ? 'Light Theme' : 'Dark Theme'}
          onPress={() => toggleTheme()}
          disabled={disabled}
        />

        <TabItem
          iconName="help-with-circle"
          iconType="entypo"
          text="Help"
          onPress={() => ({})}
          disabled={disabled}
        />

        <TabItem
          iconName="logout-variant"
          iconType="material-community"
          text="Logout"
          onPress={() => {
            dispatch(logOut());
            navigate('/login');
          }}
          disabled={false}
        />
      </View>
      <View
        style={[
          styles.triangle,
          { borderBottomColor: theme?.menu?.background },
        ]}
      />
    </View>
  );
};

const styles = EStyleSheet.create({
  mainView: { marginLeft: '-22rem', marginBottom: '-12rem' },
  container: {
    width: '238rem',
    paddingVertical: '25rem',
    marginLeft: '20rem',
    borderRadius: '6rem',
  },
  tabStyles: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginHorizontal: 0,
    paddingHorizontal: 15
  },
  divider: {
    width: '90%',
    height: 1,
    backgroundColor: '#21222b',
    marginVertical: '20rem',
    marginHorizontal: '12rem',
  },
  textStyle: {
    // color: '#fff',
    paddingVertical: '10rem',
  },
  iconStyle: {
    alignItems: 'center',
    marginTop: '-5rem',
    marginRight: '6rem',
  },
  triangle: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderBottomWidth: 7,
    borderRadius: 4,
    marginLeft: '30rem',
    marginTop: -1,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    transform: [{ rotate: '180deg' }],
  },
  tag: {
    height: 22,
    width: 50,
    borderRadius: 6,
    backgroundColor: '#DFFBEF',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default Menu;
