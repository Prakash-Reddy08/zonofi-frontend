import { StatusBar, View, Animated as RNAnimated } from 'react-native';
import {
  AppliedFilters,
  IconButtonGroup,
  ListInputItemOptions,
  LedgerInformationDetailsCard,
  OrderedProductsListItem,
  Strings,
  Toast,
  colors,
  getSelectedFilterIds,
  globalStyles,
  OrderDetailsModalGroup,
  OrderDetailsModalGroupRefObject,
  OrderVariants,
  ZONOAPPROUTES,
  Header,
  ZonoDistributorHomeScreenHeader,
} from '@zonofi/zono-app';
import React from 'react';
import _ from 'lodash';
import {
  clearAppliedFilter,
  dispatch,
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetIndividualPaymentsQuery,
} from '@zonofi/seller-rtk-store';
import { getDefaultHeaderHeight } from '@react-navigation/elements';
import {
  useSafeAreaFrame,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { OrderStackNavProps, QuickLinksStackNavProps } from '../../navigation';

export const LedgerDetailsScreen: React.FC<
  QuickLinksStackNavProps<'LedgerDetailsScreen'>
> = ({ route, navigation }) => {
  const id = route?.params?.id;

  const docNumber = route?.params?.docNumber;

  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  React.useEffect(() => {
    fetch({
      paymentId: String(id),
      includeSettlement: true,
      workspaceId: selectedPrincipal.workspaceId,
      sellerWorkspaceId: selectedPrincipal.principalWorkspaceId,
    });
  }, [docNumber]);

  const frame = useSafeAreaFrame();
  const { top } = useSafeAreaInsets();
  const headerHeight = getDefaultHeaderHeight(frame, false, top);

  return (
    <React.Fragment>
      <StatusBar
        backgroundColor={colors['lightTheme'].header}
        barStyle="dark-content"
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
        <ZonoDistributorHomeScreenHeader
          headerText={docNumber ?? '-'}
          subHeaderText={''}
          goBack={() => {
            navigation?.canGoBack && navigation?.goBack();
            dispatch(clearAppliedFilter());
          }}
        />
      </View>
    </React.Fragment>
  );
};
