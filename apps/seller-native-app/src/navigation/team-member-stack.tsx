import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SELLER_NATIVE_APP_ROUTES } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import React from 'react';
import { AddTeamMemberScreen, TeamScreen } from '../screens';
import { TeamMemberStackParamList } from './stack-param-list';
import { TeamHeader } from '@zonofi/seller-team-member-stack';
import { Strings } from '@zonofi/shared';
const Stack = createNativeStackNavigator<TeamMemberStackParamList>();
type TeamMemberStackProps = {};

export const TeamMemberStack: React.FC<TeamMemberStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.TEAM_SCREEN}
        component={TeamScreen}
        options={{
          header: ({ navigation }) => (
            <TeamHeader
              title={Strings.TEAM}
              goBack={() =>
                navigation.navigate(
                  SELLER_NATIVE_APP_ROUTES.BOTTOMNAVIGATIONSTACK,
                  { screen: SELLER_NATIVE_APP_ROUTES.HOMESTACK }
                )
              }
            />
          ),
        }}
      />
      <Stack.Screen
        name={SELLER_NATIVE_APP_ROUTES.ADD_TEAM_MEMBER_SCREEN}
        component={AddTeamMemberScreen}
        options={{
          header: ({ navigation }) => (
            <TeamHeader
              title={Strings.ADD_TEAM}
              goBack={() =>
                navigation.navigate(SELLER_NATIVE_APP_ROUTES.TEAM_SCREEN)
              }
            />
          ),
        }}
      />
    </Stack.Navigator>
  );
};
