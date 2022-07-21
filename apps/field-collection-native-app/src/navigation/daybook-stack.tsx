import React from 'react';
import { CollectionReportScreen } from '../screens';
import { DayBookStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
import { Header } from '@zonofi/field-collection-collection-stack';

const Stack = createNativeStackNavigator<DayBookStackParamList>();
type DaybookStackProps = {};

export const DayBookStack: React.FC<DaybookStackProps> = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.DAYBOOK_COLLECTION_REPORT_SCREEN}
        component={CollectionReportScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <Header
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
