import React from 'react';
import { CollectionReportScreen, DayBookScreen } from '../screens';
import { DayBookStackParamList } from './stack-param-list';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FIELD_COLLECTION_ROUTES, Strings } from '@zonofi/helpers';
import { Header } from '@zonofi/field-collection-daybook-stack';
import { ReportHeader} from '@zonofi/field-collection-daybook-stack';
import { getTeamMember, store } from '@zonofi/store';
import { PendingInvoicesReportScreen } from '../screens/daybook-stack/pending-invoices-report-screen/PendingInvoicesReportScreen';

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
          header: () => {
            return (
              <Header
                user={teamMember?.name}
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
              <ReportHeader
                header={Strings.COLLECTION_REPORT}
                subHeader={undefined}
                navigation={navigation}
                iconType={'entypo'}
                iconName={'share'}
                onBackPress={() => {
                  navigation.navigate(FIELD_COLLECTION_ROUTES.DAYBOOKSTACK, {
                    screen: FIELD_COLLECTION_ROUTES.DAY_BOOK_SCREEN,
                  });
                }}
              />
            );
          },
        }}
      />
      <Stack.Screen
        name={FIELD_COLLECTION_ROUTES.DAYBOOK_PENDING_INVOICES_REPORT_SCREEN}
        component={PendingInvoicesReportScreen}
        options={{
          header: ({ navigation }) => {
            return (
              <ReportHeader
                header={'Pending Invoices Report'}
                subHeader={undefined}
                navigation={navigation}
                iconType={'entypo'}
                iconName={'share'}
                onBackPress={() => {
                  navigation.navigate(FIELD_COLLECTION_ROUTES.DAYBOOKSTACK, {
                    screen: FIELD_COLLECTION_ROUTES.DAY_BOOK_SCREEN,
                  });
                }}
              />
            );
          },
        }}
      />
    </Stack.Navigator>
  );
};
