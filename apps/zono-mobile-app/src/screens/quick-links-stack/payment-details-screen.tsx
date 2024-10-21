import { SafeAreaView, View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  ListShimmerLoader,
  PaymentCard,
  Strings,
  TopHeader,
  useGetPaymentDetails,
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import {
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const PaymentDetailsScreen: React.FC<
  QuickLinksStackNavProps<'PaymentDetailsScreen'>
> = ({ navigation, route }) => {
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);
  const { response } = useGetPaymentDetails({
    paymentId: route.params?.id,
  });
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.PAYMENT_DETAILS))}
        subHeaderText={
          selectedPrincipal?.spaceName || userData?.firstName || '-'
        }
        onGoBack={() => {
          navigation?.canGoBack() && navigation?.goBack();
        }}
      />
      <View style={[globalStyles.p16]}>
        {response.isUninitialized ||
        response.isFetching ||
        response.isLoading ? (
          <ListShimmerLoader
            height={ACTUAL_HEIGHT * 0.26}
            width={ACTUAL_WIDTH * 0.84}
            listItemCount={1}
          />
        ) : (
          <PaymentCard
            item={response.data as any}
            isDetail={true}
            onPress={() => {}}
          />
        )}
      </View>
    </SafeAreaView>
  );
};
