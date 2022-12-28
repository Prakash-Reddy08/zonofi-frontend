import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import _ from 'lodash';
import { View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { OrdersAppWebView } from '../../screens';
import { connect } from 'react-redux';
import { SalesHeader, SVGS } from '@zonofi/seller-components';
import {
  channelsOperations,
  linkedWorkspacesOperations,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import { OrdersLayout } from '../../screens/CommereceWebView';
const Commerce = createStackNavigator();

const CommerceNavigator = (props) => {
  const { orderId, linkedWorkSpaces } = props;

  return (
    <Commerce.Navigator
      initialRouteName={'orders'}
      screenOptions={{
        headerShown: false,
        title: 'Commerce',
      }}
    >
      <Commerce.Screen
        name="orders"
        component={OrdersLayout}
        initialParams={{
          appId: 'ORDAPP01',
          id: orderId[0]?.id,
          salesPage: true,
        }}
      />
    </Commerce.Navigator>
  );
};

const styles = EStyleSheet.create({
  linearGradientStyle: {
    width: '100%',
    overflow: 'hidden',
    height: '100%',
  },
  container: {
    display: 'flex',
    width: '100%',
    height: '75%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: 'white',
    fontFamily: 'Fira Sans,Regular',
    fontSize: 14,
  },
});
// @ts-ignore
const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  const channels = channelsOperations.getAllChannels();
  const linkedWorkSpaces = linkedWorkspacesOperations
    //@ts-ignore
    ?.getAllLinkedWorkspaces()
    //@ts-ignore
    ?.filter((item) => {
      if (item?.clientWorkspaceId === workspaceData?.id) {
        return item;
      }
    });
  if (channels) {
    const orderId = channels?.filter((el) => el.appId === 'ORDAPP01');
    return {
      orderId,
      workspaceData,
      linkedWorkSpaces,
    };
  }
};

const mapDispatchToProps = {};
export default connect(mapStateToProps, mapDispatchToProps)(CommerceNavigator);
