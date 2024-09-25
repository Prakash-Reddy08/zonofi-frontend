import { SafeAreaView, ScrollView, View, StatusBar } from 'react-native';
import { ThreadsStackNavProps } from '../../../navigation';
import {
  colors,
  globalStyles,
  LedgerInfoScroll,
  CustomerHeaderComponent,
  CustomerFirmDetailComponent,
  CustomerActionsComponent,
  CustomerMediaComponent,
  CustomerLockCompoenent,
  CustomerMmeberListComponent,
} from '@zonofi/zono-app';

export const CustomerDetailsScreen: React.FC<
  ThreadsStackNavProps<'CustomerDetailsScreen'>
> = ({ navigation }) => {
  return (
    <>
      <StatusBar backgroundColor={colors['lightTheme'].grayishblue} />
      <SafeAreaView
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
      >
        {/* HeaderComponent */}
        <CustomerHeaderComponent />

        {/* Body Component */}
        <ScrollView
          contentContainerStyle={[globalStyles.pB50]}
          showsVerticalScrollIndicator={false}
        >
          <View style={[globalStyles.mT6]}>
            <LedgerInfoScroll />
            <View style={[globalStyles.pH16, { marginTop: -5 }]}>
              <CustomerFirmDetailComponent />
              <CustomerActionsComponent />
              <CustomerMediaComponent />
              <CustomerMmeberListComponent />
              <CustomerLockCompoenent />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};
