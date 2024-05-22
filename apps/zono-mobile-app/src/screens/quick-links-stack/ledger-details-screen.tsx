import { getDefaultHeaderHeight } from '@react-navigation/elements';
import {
  clearAppliedFilter,
  dispatch,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import {
  LedgerInformationDetailsCard,
  TopHeader,
  colors,
  globalStyles
} from '@zonofi/zono-app';
import React from 'react';
import { Animated as RNAnimated, StatusBar, View } from 'react-native';
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { QuickLinksStackNavProps } from '../../navigation';

export const LedgerDetailsScreen: React.FC<
  QuickLinksStackNavProps<'LedgerDetailsScreen'>
> = ({ route, navigation }) => {
  const id = route?.params?.id;

  const docNumber = route?.params?.docNumber;

  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  React.useEffect(() => {
    if (id) {
      fetch({
        paymentId: String(id),
        includeSettlement: true,
        workspaceId: selectedPrincipal.workspaceId,
        sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
      });
    }
  }, [id]);

  const frame = useSafeAreaFrame();
  const { top } = useSafeAreaInsets();
  const headerHeight = getDefaultHeaderHeight(frame, false, top);

  return (
    <React.Fragment>
      <StatusBar
        translucent
        backgroundColor={colors['lightTheme'].transparent}
      />

      <RNAnimated.ScrollView
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].background,
            overflow: 'visible',
          },
        ]}
        contentContainerStyle={{ paddingTop: headerHeight + 30 }}
      >
        <LedgerInformationDetailsCard
          summary={response?.data}
          navigation={navigation}
        />
      </RNAnimated.ScrollView>
      <View style={[globalStyles.posAbsolute, globalStyles.width100]}>
        <TopHeader
          headerText={docNumber ?? '-'}
          subHeaderText={''}
          onGoBack={() => {
            navigation?.canGoBack && navigation?.goBack();
            dispatch(clearAppliedFilter());
          }}
        />
      </View>
    </React.Fragment>
  );
};
