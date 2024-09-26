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
  InviteUserType,
  Toast,
} from '@zonofi/zono-app';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';

export const CustomerDetailsScreen: React.FC<
  ThreadsStackNavProps<'CustomerDetailsScreen'>
> = ({ navigation }) => {
  const loggedInUserType = useGetLoggedInUserType();
  const isPrincipal = loggedInUserType === InviteUserType.PRINCIPAL;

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
        <Toast position="bottom" />
        
        {/* Body Component */}
        <ScrollView
          contentContainerStyle={[globalStyles.pB50]}
          showsVerticalScrollIndicator={false}
        >
          <View style={[globalStyles.mT4]}>
            <LedgerInfoScroll />
            <View style={[globalStyles.pH16, globalStyles.mTMinus10]}>
              <CustomerFirmDetailComponent />
              <CustomerActionsComponent />
              <CustomerMediaComponent />
              <CustomerMmeberListComponent />
              {isPrincipal && <CustomerLockCompoenent />}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};
