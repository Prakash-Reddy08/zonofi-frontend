import { SafeAreaView, ScrollView, View, StatusBar } from 'react-native';
import { ThreadsStackNavProps } from '../../../navigation';
import {
  colors,
  globalStyles,
  Text,
  LedgerInfoScroll,
  CustomerHeaderComponent,
  CustomerFirmDetailComponent,
  CustomerActionsComponent,
  CustomerMediaComponent,
  CustomerLockCompoenent,
  CustomerMmeberListComponent,
} from '@zonofi/zono-app';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';

export const CustomerDetailsScreen: React.FC<
  ThreadsStackNavProps<'CustomerDetailsScreen'>
> = ({ navigation }) => {
  const channel = useAppSelector(getCurrentChannel);

  const {
    id: channelId,
    sellerWorkspaceId: sId,
    customerName,
  } = channel || {};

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
        <CustomerHeaderComponent customerName={customerName ?? ''} />

        {/* Body Component */}
        <ScrollView
          contentContainerStyle={[globalStyles.pB50]}
          showsVerticalScrollIndicator={false}
        >
          <View style={[globalStyles.mT6]}>
            <LedgerInfoScroll />
            <View style={[globalStyles.pH16]}>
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
