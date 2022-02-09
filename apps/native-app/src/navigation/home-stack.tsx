import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { HomeStackParamList } from './stack-param-list'
import { HomeScreen, RewardScreen, VendorScreen } from '../screens'
import { ROUTES } from '@zonofi/helpers'
import HomeIcon from '../assets/svgs/home_icon_unfocused.svg'

const Tab = createBottomTabNavigator<HomeStackParamList>()

export const HomeStack:React.FC = () => {
    return (
        <Tab.Navigator>
            <Tab.Screen
              name='HomeScreen'
              component={HomeScreen}
              options={{
                  tabBarLabel: ROUTES.HOME_SCREEN,
                  tabBarIcon: ({focused,color,size}) => (
                      <HomeIcon/>
                  )
              }}
            />
            <Tab.Screen
              name='RewardScreen'
              component={RewardScreen}
              options={{
                  tabBarLabel: ROUTES.REWARD_SCREEN,
                  tabBarIcon: ({focused,color,size}) => (
                      <HomeIcon/>
                  )
              }}
            />
          <Tab.Screen
              name='VendorScreen'
              component={VendorScreen}
              options={{
                  tabBarLabel: ROUTES.VENDOR_SCREEN,
                  tabBarIcon: ({focused,color,size}) => (
                      <HomeIcon/>
                  )
              }}
            />  
        </Tab.Navigator>
    )
}