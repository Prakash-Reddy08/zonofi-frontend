import { SafeAreaView, ScrollView, View, StatusBar } from 'react-native';
import {
  colors,
  globalStyles,
  LedgerInfoScroll,
  CustomerHeaderComponent,
  CustomerFirmDetailComponent,
  CustomerActionsComponent,
  CustomerLockComponent,
  InviteUserType,
  Toast,
  ThreadMediaComponent,
  ThreadCustomerMemberList,
  useChannelDetails,
  ThreadLeaveComponent,
} from '@zonofi/zono-app';

export const CustomerDetailsComponent: React.FC = () => {
  const { loggedInUserType, isSalesOrPricipal } = useChannelDetails();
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
        <Toast />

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
              <ThreadMediaComponent />
              <ThreadCustomerMemberList />
              {/* {isSalesOrPricipal && <ThreadLeaveComponent />} */}
              {isPrincipal && <CustomerLockComponent />}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};
