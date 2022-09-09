import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
//Todo
import {
  MaterialIcons,
  FontAwesome,
  MaterialCommunityIcons,
  Ionicons,
  Entypo,
} from '@expo/vector-icons';
import { connect } from 'react-redux';
import { useTheme } from 'react-native-paper';
import { useLinkTo, useNavigation } from '@react-navigation/native';
import {
  userOperations,
  hierarchyOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { CommonActions } from '@react-navigation/native';
import { configureStore } from '@zonofi/seller-store';

const Menu = (props) => {
  const {
    userfirstName,
    mobile,
    getHierarchyList,
    workspaceData,
    hierarchyList,
  } = props;
  const theme = useTheme() as any;
  const { fonts, fontSize, colors } = theme;
  const linkTo = useLinkTo();
  const navigation = useNavigation();
  let title = props.workspaceTitle.split(' ').join('');
  const { userRole } = props;
  const { dispatch } = configureStore({});

  React.useEffect(() => {
    if (workspaceData) {
      getHierarchyList({ workspaceId: workspaceData.id });
    }
  }, [getHierarchyList, workspaceData]);

  return (
    <View style={styles['mainView']}>
      <View style={styles['container']}>
        <View>
          <Text style={[fonts.semiBold, fontSize.p3, { color: colors.white }]}>
            {props.workspaceTitle}
            {userfirstName === props.workspaceTitle ? '' : '/'}
            {userfirstName === props.workspaceTitle ? '' : userfirstName}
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
          <MaterialIcons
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
          <FontAwesome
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
          <Ionicons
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
          <MaterialCommunityIcons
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
            <MaterialCommunityIcons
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
        {/* <TouchableOpacity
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
          }}
          style={{flexDirection: 'row', alignItems: 'center'}}>
          <MaterialCommunityIcons
            name="file-search"
            color="#fff"
            size={20}
            style={styles.iconStyle}
          />
          <Text style={[fonts.regular, fontSize.p1, styles.textStyle]}>
            Create Workspace
          </Text>
        </TouchableOpacity> */}
        <View style={styles['divider']} />
        <TouchableOpacity
          onPress={() => linkTo('/admin/settings')}
          style={{ flexDirection: 'row', alignItems: 'center' }}
        >
          <Ionicons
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
          <Entypo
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
          onPress={async () => {
            dispatch(userOperations.logout());
            // window.location.reload();
            setTimeout(() => {
              navigation.dispatch(
                CommonActions.reset({
                  index: 1,
                  routes: [{ name: 'AuthStack' }],
                })
              );
              // linkTo('/admin');
            }, 0);
          }}
          style={[styles['logout']]}
        >
          <MaterialCommunityIcons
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

const mapStateToProps = ({}, props) => {
  let workspaceData = workspacesOperations.getWorkspaceById(props.id);
  let hierarchyList = hierarchyOperations.getHierarchyItems();
  const workspaceTitle = workspaceData?.spaceName || '';
  const role = workspaceData?.role;
  return {
    workspaceTitle,
    role,
    hierarchyList,
    workspaceData,
  };
};

const mapDispatchToProps = {
  getHierarchyList: hierarchyOperations.getHierarchyList,
};

export default connect(mapStateToProps, mapDispatchToProps)(Menu);
