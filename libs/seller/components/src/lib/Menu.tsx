import React, { useContext, useEffect } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { useLinkTo } from '@react-navigation/native';
import Icon from 'react-native-easy-icon';
import {
  dispatch,
  getHierarchyItems,
  getUserData,
  getWorkspace,
  logOut,
  useAppSelector,
  useLazyGetHierarchyListQuery,
} from '@zonofi/seller-rtk-store';
import { NavigationService } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from './Assets';

const Menu = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme, toggleTheme } = currentTheme;

  const theme1 = useTheme() as any;
  const workspaceData = useAppSelector(getWorkspace);
  const { fonts, fontSize, colors } = theme1;
  const linkTo = useLinkTo();
  const user = useAppSelector(getUserData);
  const userRole = user?.role;
  const userfirstName = user?.firstName;
  const mobile = user?.mobile;
  const role = workspaceData?.role;
  const workspaceTitle = workspaceData?.spaceName || '';
  let title = workspaceTitle.split(' ').join('');
  const hierarchyList = getHierarchyItems();
  const [getHierarchyList] = useLazyGetHierarchyListQuery();

  React.useEffect(() => {
    if (workspaceData) {
      getHierarchyList({ workspaceId: workspaceData.id });
    }
  }, [workspaceData]);

  useEffect(() => {
    console.log(theme, 'theme');
  }, [theme]);
  return (
    <View style={styles['mainView']}>
      <View style={styles['container']}>
        <View>
          <Text style={[fonts.semiBold, fontSize.p3, { color: colors.white }]}>
            {workspaceTitle}
            {userfirstName === workspaceTitle ? '' : '/'}
            {userfirstName === workspaceTitle ? '' : userfirstName}
          </Text>
          <Text style={[fonts.regular, fontSize.p0, { color: '#a1a3b4' }]}>
            +{mobile?.slice(1)}
          </Text>
          <Text style={[fonts.regular, fontSize.p0, { color: '#a1a3b4' }]}>
            zonoapp.com/{title}
          </Text>
        </View>
        <View style={styles['divider']} />
        <TouchableOpacity
          onPress={() => linkTo('/admin/teaminvites')}
          style={{ flexDirection: 'row', alignItems: 'center' }}
        >
          <Icon
            type="material"
            name="person-add-alt-1"
            color="#fff"
            size={20}
            style={styles['iconStyle']}
          />
          <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
            Teams
          </Text>
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => linkTo('/admin/invites')}
          style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Icon type='font-awesome'
            name="group"
            color="#fff"
            size={20}
            style={styles.iconStyle}
          />
          <Text style={[fonts.regular, fontSize.p1, styles.textStyle]}>
            Customers
          </Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          onPress={() => {
            if (hierarchyList.length > 0) {
              linkTo('/admin/hierarchy/list');
            } else {
              linkTo('/admin/hierarchy/create');
            }
          }}
          style={{ flexDirection: 'row', alignItems: 'center' }}
        >
          <Icon
            type="ionicon"
            name="md-settings"
            color="#fff"
            size={20}
            style={styles['iconStyle']}
          />
          <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
            Customers Hierarchy
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => linkTo('/admin/imports')}
          style={{ flexDirection: 'row', alignItems: 'center' }}
        >
          <Icon
            type="material-community"
            name="file-search"
            color="#fff"
            size={20}
            style={styles['iconStyle']}
          />
          <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
            Imports
          </Text>
        </TouchableOpacity>
        {userRole === 'support' && (
          <TouchableOpacity
            onPress={() => {
              linkTo('/admin/loginOnBehalf');
            }}
            style={{ flexDirection: 'row', alignItems: 'center' }}
          >
            <Icon
              type="material-community"
              name="login-variant"
              color="#fff"
              size={20}
              style={styles['iconStyle']}
            />
            <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
              Login On Behalf
            </Text>
          </TouchableOpacity>
        )}
        <View style={styles['divider']} />
        <TouchableOpacity onPress={() => toggleTheme()}>
          {/* <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
            {theme.enableEdit ? <>
            </>'Light Theme' : 'Dark Theme'}
          </Text> */}
          {theme.enableEdit ? (
            <View style={{ flexDirection: 'row', marginLeft: -5 }}>
              <img
                src={SVGS.LightTheme}
                height={30}
                width={30}
                style={{ marginTop: 5, marginRight: 2 }}
              />
              <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
                Light Theme
              </Text>
            </View>
          ) : (
            <View style={{ flexDirection: 'row', marginLeft: -2 }}>
              <img
                src={SVGS.DarkTheme}
                height={23}
                width={23}
                style={{ marginTop: 5, marginRight: 2 }}
              />
              <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
                Dark Theme
              </Text>
            </View>
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => linkTo('/admin/settings')}
          style={{ flexDirection: 'row', alignItems: 'center' }}
        >
          <Icon
            type="ionicon"
            name="md-settings"
            color="#fff"
            size={20}
            style={styles['iconStyle']}
          />
          <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
            Preferences
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => linkTo('/admin/help')}
          style={{ flexDirection: 'row', alignItems: 'center' }}
        >
          <Icon
            type="entypo"
            name="help-with-circle" // Placeholder Icon Only
            color="#fff"
            size={20}
            style={styles['iconStyle']}
          />
          <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
            Help
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            dispatch(logOut());
            linkTo('/login');
          }}
          style={[styles['logout']]}
        >
          <Icon
            type="material-community"
            name="logout-variant" // Placeholder Icon Only
            color="#fff"
            size={20}
            style={styles['iconStyle']}
          />
          <Text style={[fonts.regular, fontSize.p1, styles['textStyle']]}>
            Logout
          </Text>
        </TouchableOpacity>
      </View>
      <View style={[styles['triangle']]} />
    </View>
  );
};

const styles = EStyleSheet.create({
  mainView: { marginLeft: '-22rem', marginBottom: '-12rem' },
  container: {
    width: '238rem',
    paddingVertical: '25rem',
    paddingHorizontal: '20rem',
    backgroundColor: '#4a4c58',
    marginLeft: '20rem',
    borderRadius: '6rem',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#21222b',
    marginVertical: '20rem',
  },
  textStyle: {
    color: '#fff',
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
    borderBottomColor: '#4a4c58',
    transform: [{ rotate: '180deg' }],
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default Menu;
