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
} from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, ALL_ROUTES } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
export interface MenuProps {
  disabled?: boolean;
}
const Menu: React.FC<MenuProps> = ({ disabled }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme, toggleTheme } = currentTheme;

  const theme1 = useTheme() as any;
  const workspaceData = useAppSelector(getWorkspace);
  const { fonts, fontSize } = theme1;
  const navigate = useNavigate();
  const user = useAppSelector(getUserData);
  const userRole = user?.role;
  const userfirstName = user?.firstName;
  const mobile = user?.mobile;
  const workspaceTitle = workspaceData?.spaceName || '';
  const hierarchyList = getHierarchyItems();
  const [getHierarchyList] = useLazyGetHierarchyListQuery();
  const [logout] = useLogoutMutation();
  const isPrincipal = useGetLoggedInUserType() === 'principal';

  React.useEffect(() => {
    if (workspaceData) {
      getHierarchyList({ workspaceId: workspaceData.id });
    }
  }, [workspaceData]);

  return (
    <View style={styles['mainView']}>
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme?.menu?.background,
            elevation: 3, // Android elevation
            shadowColor: '#00000029',
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.6,
            shadowRadius: 6,
            // borderColor: theme.enableEdit ? 'rgb(41, 41, 51)' : '#C9CCD680',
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
            +{mobile?.slice(1)}
          </Text>

          <View style={styles.tag}>
            <Text style={[fonts.regular, { color: '#5E9A75', fontSize: 10 }]}>
              {user?.workspaceRoles?.length > 0 ? user.workspaceRoles[0] : ''}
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
        <Hoverable>
          {({ hovered }) => (
            <TouchableOpacity
              onPress={() => navigate(ALL_ROUTES.FIRM_DETAILS)}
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
                type="font-awesome5"
                name="user-alt"
                color={
                  hovered
                    ? theme.enableEdit
                      ? theme.text.primary
                      : theme.secondary
                    : theme.text.primary
                }
                size={13}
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
                My Account
              </Text>
            </TouchableOpacity>
          )}
        </Hoverable>
        {isPrincipal && (
          <Hoverable>
            {({ hovered }) => (
              <TouchableOpacity
                onPress={() => !disabled && navigate(ALL_ROUTES.CONFIGURATIONS)}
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
                  type="material"
                  name="person-add-alt-1"
                  color={
                    hovered
                      ? theme.enableEdit
                        ? theme.text.primary
                        : theme.secondary
                      : theme.text.primary
                  }
                  size={20}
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
                  Configurations
                </Text>
              </TouchableOpacity>
            )}
          </Hoverable>
        )}
        <Hoverable>
          {({ hovered }) => (
            <TouchableOpacity
              onPress={() =>
                !disabled && navigate(ALL_ROUTES.TEAM_INVITES_LIST)
              }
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
                type="material"
                name="person-add-alt-1"
                color={
                  hovered
                    ? theme.enableEdit
                      ? theme.text.primary
                      : theme.secondary
                    : theme.text.primary
                }
                size={20}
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
                Manage Teams
              </Text>
            </TouchableOpacity>
          )}
        </Hoverable>
        <>
          <Hoverable>
            {({ hovered }) => (
              <TouchableOpacity
                onPress={() => {
                  if (!disabled) {
                    if (hierarchyList.length > 0) {
                      navigate(ALL_ROUTES.HIERARCHY_LIST);
                    } else {
                      navigate(ALL_ROUTES.HIERARCHY_CREATE);
                    }
                  }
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
                  type="ionicon"
                  name="md-settings"
                  color={
                    hovered
                      ? theme.enableEdit
                        ? theme.text.primary
                        : theme.secondary
                      : theme.text.primary
                  }
                  size={18}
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
                  Customers Hierarchy
                </Text>
              </TouchableOpacity>
            )}
          </Hoverable>
          <Hoverable>
            {({ hovered }) => (
              <TouchableOpacity
                onPress={() => {
                  if (!disabled) {
                    navigate(ALL_ROUTES.IMPORTS);
                  }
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
                  name="file-search"
                  color={
                    hovered
                      ? theme.enableEdit
                        ? theme.text.primary
                        : theme.secondary
                      : theme.text.primary
                  }
                  size={18}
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
                  Imports
                </Text>
              </TouchableOpacity>
            )}
          </Hoverable>
        </>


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
        <Hoverable>
          {({ hovered }) => (
            <TouchableOpacity
              onPress={() => toggleTheme()}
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
              {theme.enableEdit ? (
                <>
                  <Icon
                    type="ionicon"
                    name="sunny"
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
                    Light Theme
                  </Text>
                </>
              ) : (
                <>
                  <Icon
                    type="ionicon"
                    name="moon"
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
                    Dark Theme
                  </Text>
                </>
              )}
            </TouchableOpacity>
          )}
        </Hoverable>
        <Hoverable>
          {({ hovered }) => (
            <TouchableOpacity
              // onPress={() => linkTo('/admin/help')}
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
                type="entypo"
                name="help-with-circle" // Placeholder Icon Only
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
                Help
              </Text>
            </TouchableOpacity>
          )}
        </Hoverable>
        <Hoverable>
          {({ hovered }) => (
            <TouchableOpacity
              onPress={() => {
                // logout();
                dispatch(logOut());
                navigate('/login');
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
                name="logout-variant" // Placeholder Icon Only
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
                Logout
              </Text>
            </TouchableOpacity>
          )}
        </Hoverable>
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
    paddingHorizontal: '12rem',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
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
    width: 47,
    borderRadius: 6,
    backgroundColor: '#DFFBEF',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default Menu;
