import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
// import {createDrawerNavigator} from '@react-navigation/drawer';
// import {
//   MaterialIcons,
//   FontAwesome,
//   MaterialCommunityIcons,
// } from '@expo/vector-icons';
// import EStyleSheet from 'react-native-extended-stylesheet';
// import ZonoIconSet from '../Config/ZonoIconSet';
// import {MobileDrawer} from '@zonofi/seller-components';
// import {ConnectTabNavigator} from './index.native';
// import Help from '../Layouts/Mobile/Help';
// import {CreateWorkspaceStackNavigator} from './CreateWorkSpaceStackNavigator';
// import {
//   InvitesScreenNavigator,
//   TeamInvitesScreenNavigator,
//   ImportLedgerScreenNavigator,
// } from './InviteScreenNavigator.native';
// import Settings from '../Layouts/Mobile/Settings';
// import Hierarchy from '../Layouts/Mobile/Hierarchy/HierarchyList';
// import {connect} from 'react-redux';
// import LoginOnBehalfLayout from '../Layouts/Mobile/LoginOnBehalf';
// import {createDrawerNavigator} from '@react-navigation/drawer';
// // Drawer
// const Drawer = createDrawerNavigator();
// const drawerIconColor = '#fff';

// // Placeholder Component
// const PlaceholderComponent = () => {
//   return <Text> Placeholder Component </Text>;
// };

// const DrawerNavigator = (props) => {
//   const [screenParam, setScreenParam] = useState('');

//   useEffect(() => {
//     setScreenParam(props?.route?.params?.screen ?? '');
//   }, [props?.route?.params?.screen]);

//   const drawerStyle = {width: '90%'};
//   return (
//     <Drawer.Navigator
//       initialRouteName="App"
//       drawerType={'slide'}
//       drawerContentOptions={{
//         inactiveTintColor: 'white',
//         activeTintColor: '#3cb371',
//         itemStyle: {marginVertical: 0},
//       }}
//       drawerStyle={drawerStyle}
//       drawerContent={(props) => (
//         <MobileDrawer {...props} screen={screenParam} />
//       )}>
//       <Drawer.Screen
//         name="App"
//         component={ConnectTabNavigator}
//         options={{
//           headerShown: false,
//         }}
//       />
//       {/* <Drawer.Screen
//         name="CreateWorkspace"
//         component={CreateWorkspaceStackNavigator}
//         options={{
//           headerShown: false,
//         }}
//       /> */}
//       <Drawer.Screen
//         name="Teams"
//         component={TeamInvitesScreenNavigator}
//         options={{
//           headerShown: false,
//           drawerIcon: () => (
//             <Icon type='material'
//               name="person-add-alt-1"
//               color={drawerIconColor}
//               style={styles.iconStyle}
//             />
//             // <ZonoIconSet
//             //   name="icon-group" // Placeholder Icon Only
//             //   size={drawerIconSize}
//             //   color={drawerIconColor}
//             // />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Login On Behalf"
//         component={LoginOnBehalfLayout}
//         options={{
//           headerShown: false,
//           drawerIcon: () => (
//             <Icon type='material-community'
//               name="login-variant"
//               style={styles.iconStyle}
//               color={drawerIconColor}
//             />
//           ),
//         }}
//       />
//       {/* <Drawer.Screen
//         name="Imports"
//         component={ImportLedgerScreenNavigator}
//         options={{
//           headerShown: false,
//           drawerIcon: () => (
//             <Icon type='material-community'
//               name="file-search"
//               style={styles.iconStyle}
//               color={drawerIconColor}
//             />
//             // <ZonoIconSet
//             //   name="icon-group" // Placeholder Icon Only
//             //   size={drawerIconSize}
//             //   color={drawerIconColor}
//             // />
//           ),
//         }}
//       /> */}
//       <Drawer.Screen
//         name="Preferences"
//         component={Settings}
//         options={{
//           headerShown: false,
//           drawerIcon: () => (
//             <ZonoIconSet
//               name="icon-Settings"
//               style={styles.iconStyle}
//               color={drawerIconColor}
//             />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Customers Hierarchy"
//         component={Hierarchy}
//         options={{
//           headerShown: false,
//           drawerIcon: () => (
//             <ZonoIconSet
//               name="icon-Settings"
//               style={styles.iconStyle}
//               color={drawerIconColor}
//             />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Help"
//         component={Help}
//         options={{
//           headerShown: false,
//           drawerIcon: () => (
//             <ZonoIconSet
//               name="icon-Health" // Placeholder Icon Only
//               style={styles.iconStyle}
//               color={drawerIconColor}
//             />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Logout"
//         component={PlaceholderComponent}
//         options={{
//           headerShown: false,
//           drawerIcon: () => (
//             <Icon type='material-community'
//               name="logout-variant"
//               style={styles.iconStyle}
//               color={drawerIconColor}
//             />
//           ),
//         }}
//       />
//     </Drawer.Navigator>
//   );
// };
// const styles = EStyleSheet.create({
//   iconStyle: {
//     fontSize: '20rem',
//     marginLeft: '-8rem',
//     // marginTop: '10rem',
//   },
// });
// const mapStateToProps = ({sessionData}) => {
//   const isWorkspaceCreated = sessionData?.session?.isSucccess ?? false;
//   return {
//     isWorkspaceCreated,
//   };
// };

// export default connect(mapStateToProps)(DrawerNavigator);
