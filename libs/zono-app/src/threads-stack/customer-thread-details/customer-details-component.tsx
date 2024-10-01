import { SafeAreaView, ScrollView, View, StatusBar } from 'react-native';
import { useChannelDetails } from '../useChannelDetails';
import { InviteUserType } from '../../types';
import { colors, globalStyles } from '../../styles';
import { CustomerHeaderComponent } from './customer-header-component';
import { Toast } from '../../common';
import { LedgerInfoScroll } from '../../bottom-navigation-stack';
import { CustomerFirmDetailComponent } from './customer-firm-detail-component';
import { CustomerActionsComponent } from './customer-actions-component';
import {
  ThreadCustomerMemberList,
  ThreadMediaComponent,
} from '../thread-screen-details';
import { CustomerLockComponent } from './customer-lock-component';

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
