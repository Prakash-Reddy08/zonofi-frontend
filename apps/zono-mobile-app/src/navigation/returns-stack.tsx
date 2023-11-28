import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ReturnStackParamList } from './stack-param-list';
import React from 'react';
import { ReturnDetailsScreen } from '../screens';
import { Header, Strings, ZONOAPPROUTES } from '@zonofi/zono-app';
import { clearAppliedFilter, dispatch } from '@zonofi/seller-rtk-store';

const Stack = createNativeStackNavigator<ReturnStackParamList>();
type ReturnStackProps = {};

export const ReturnStack: React.FC<ReturnStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={ZONOAPPROUTES.RETURN_DETAILS_SCREEN}
        component={ReturnDetailsScreen}
        options={{
          header: (props) => (
            <Header
              title={Strings.RETURN_DETAILS}
              onPress={() => {
                const nav = props.navigation;
                nav.canGoBack() && nav.goBack();
                dispatch(clearAppliedFilter());
              }}
            />
          ),
        }}
      />
    </Stack.Navigator>
  );
};
