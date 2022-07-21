import React from 'react';
import { CollectionReportScreen, DayBookScreen } from '../screens';
import { DayBookStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
import { Header } from '@zonofi/field-collection-home-stack';
import {Header as DayBookHeader} from '@zonofi/field-collection-collection-stack';
import { getTeamMember, store } from '@zonofi/store';

const Stack = createNativeStackNavigator<DayBookStackParamList>();
type DaybookStackProps = {};

export const DayBookStack: React.FC<DaybookStackProps> = () => {
  const teamMember = getTeamMember(store.getState());
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.DAY_BOOK_SCREEN}
        component={DayBookScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <Header
                user={teamMember?.name}
                navigation={navigation}
                onPress={() => {
                  navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
                    screen: FIELD_COLLECTION_ROUTES.ROUTES_SCREEN,
                  });
                }}
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.DAYBOOK_COLLECTION_REPORT_SCREEN}
        component={CollectionReportScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <DayBookHeader
                header={Strings.COLLECTION_REPORT}
                subHeader={undefined}
                navigation={navigation}
                iconType={'entypo'}
                iconName={'share'}
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
