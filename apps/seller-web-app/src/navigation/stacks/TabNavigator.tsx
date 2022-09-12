import React, { useEffect } from 'react';
import { View } from 'react-native';
import { StackActions } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { connect } from 'react-redux';
import { HomeLayout, ChatsLayout } from '../../screens';
import _isEmpty from 'lodash/isEmpty';
import {
  ChannelIcon,
  HomeIcon,
  LedgerIcon,
  ThreadsIcon,
  CustomersIcon,
} from '@zonofi/seller-components';
import { AnalyticsService } from '@zonofi/seller-helpers';
import { threadOperations, channelsOperations } from '@zonofi/seller-store';
import {
  CustomersTabNavigator,
  LedgerTabNavigator,
  ThreadTabNavigator,
} from './ChildTabNavigators';
import Icon from 'react-native-easy-icon';

const Tab = createBottomTabNavigator();

const TabNavigator = (props: any) => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      //@ts-ignore
      lazy={false}
      // make false later
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#64e6ba',
        tabBarInactiveTintColor: '#a1a3b4',
        tabBarStyle: {
          borderTopWidth: 0,
          backgroundColor: '#202129',
          height: 70,
          paddingTop: 10,
          alignItems: 'center',
          elevation: 10,
          paddingHorizontal: 20,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          width: 65,
          marginBottom: 10,
          fontFamily: 'FiraSans-Regular',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeLayout}
        options={() => {
          return {
            headerShown: false,
            tabBarLabel: 'Home',
            tabBarAccessibilityLabel: 'Home',
            tabBarIcon: ({ focused }) => (
              <HomeIcon color={focused ? '#64e6ba' : '#a1a3b4'} />
            ),
            safeAreaInsets: { top: 0 },
          };
        }}
      />
      <Tab.Screen
        name="Channels"
        component={ChatsLayout}
        listeners={{
          tabPress: (e) => {
            props.navigation.navigate('Drawer', { screen: '' });
          },
        }}
        options={() => {
          return {
            headerShown: false,
            tabBarLabel: 'Channels',
            tabBarTestID: 'Channels',
            tabBarAccessibilityLabel: 'Channels',
            tabBarIcon: ({ focused }) => (
              <>
                {props.channelCount > 0 ? (
                  <View
                    style={{
                      flexDirection: 'row',
                      position: 'relative',
                    }}
                  >
                    <ChannelIcon color={focused ? '#64e6ba' : '#a1a3b4'} />
                  </View>
                ) : (
                  <ChannelIcon color={focused ? '#64e6ba' : '#a1a3b4'} />
                )}
              </>
            ),

            safeAreaInsets: { top: 0 },
          };
        }}
      />

      <Tab.Screen
        name="Threads"
        component={ThreadTabNavigator}
        listeners={{
          tabPress: (e) => {
            props.navigation.dispatch({
              ...StackActions.popToTop(),
            });
            AnalyticsService.logEvent({
              category: 'Threads',
              action: 'Threads_tab_clicked',
            });
          },
        }}
        options={() => {
          return {
            headerShown: false,
            tabBarLabel: 'Threads',
            tabBarTestID: 'Threads',
            tabBarAccessibilityLabel: 'Threads',
            tabBarIcon: ({ focused }) => (
              <>
                {props.threadCount > 0 ? (
                  <View
                    style={{
                      flexDirection: 'row',
                      position: 'relative',
                      left: '15%',
                    }}
                  >
                    <ThreadsIcon color={focused ? '#64e6ba' : '#a1a3b4'} />
                    <Icon
                      name="dot"
                      type="octicon"
                      size={14}
                      color="red"
                      style={{
                        position: 'relative',
                        top: '-5%',
                        right: '4%',
                      }}
                    />
                  </View>
                ) : (
                  <ThreadsIcon color={focused ? '#64e6ba' : '#a1a3b4'} />
                )}
              </>
            ),
            safeAreaInsets: { top: 0 },
          };
        }}
      />

      <Tab.Screen
        name="Ledger"
        component={LedgerTabNavigator}
        listeners={{
          tabPress: (e) => {
            props.navigation.dispatch({
              ...StackActions.popToTop(),
            });
            AnalyticsService.logEvent({
              category: 'Ledger',
              action: 'ledger_tab_clicked',
            });
          },
        }}
        options={() => {
          return {
            headerShown: false,
            tabBarLabel: 'Ledger',
            tabBarTestID: 'Ledger',
            tabBarAccessibilityLabel: 'Ledger',
            tabBarIcon: ({ focused }) => (
              <LedgerIcon color={focused ? '#64e6ba' : '#a1a3b4'} />
            ),
            safeAreaInsets: { top: 0 },
          };
        }}
      />
      <Tab.Screen
        name="Customers"
        component={CustomersTabNavigator}
        listeners={{
          tabPress: (e) => {},
        }}
        options={() => {
          return {
            headerShown: false,
            tabBarLabel: 'Customers',
            tabBarTestID: 'Customers',
            tabBarAccessibilityLabel: 'Customers',
            tabBarIcon: ({ focused }) => (
              <CustomersIcon color={focused ? '#64e6ba' : '#a1a3b4'} />
            ),

            safeAreaInsets: { top: 0 },
          };
        }}
      />
    </Tab.Navigator>
  );
};

const mapStateToTabProps = (state: any) => {
  const { userData } = state;
  const threadCount = threadOperations.getTotalCountThreads();
  const channelCount = channelsOperations.getTotalCountChannels();
  return {
    user: {},
    threadCount,
    channelCount,
  };
};

export const ConnectTabNavigator = connect(mapStateToTabProps)(TabNavigator);
