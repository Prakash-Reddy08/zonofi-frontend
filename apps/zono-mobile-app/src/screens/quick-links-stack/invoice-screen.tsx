import {
  getSelectedPrincipalAccount,
  getWorkspace,
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  FilterSelectionItemOptions,
  globalStyles,
  InvoiceScreenModalGroup,
  InvoiceSummary,
  InvoiceView,
  QuickLinksStackNavProps,
  ScreenHeaderModalGroupRefObject,
  ScreenWrapper,
  SearchFilterHeader,
  Strings,
  Text,
  TopHeader,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';

export const InvoiceScreen: React.FC<
  QuickLinksStackNavProps<'InvoiceScreen'>
> = ({ navigation, route }) => {
  const ref = React.useRef<ScreenHeaderModalGroupRefObject>(null);
  const showSearchModal = () => ref?.current?.showSearchModal();
  const showFilter = () => ref?.current?.showFilterModal();
  const showAppliedFilterModal = (filter: FilterSelectionItemOptions) =>
    ref?.current?.showAppliedFilterModal(filter);

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const workspaceName = useAppSelector(getWorkspace)?.spaceName;

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={Strings.INVOICES}
        subHeaderText={
          selectedPrincipalAccount?.spaceName || workspaceName || ''
        }
        onGoBack={() => {
          navigation?.canGoBack() && navigation?.goBack();
        }}
        onSearchClick={showSearchModal}
        onFilterClick={showFilter}
      />
      <View style={[globalStyles.mV6]}>
        <InvoiceSummary />
      </View>
      <View style={[globalStyles.mB10, globalStyles.pH12]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.Transactions}
        </Text>
      </View>
      <SearchFilterHeader
        isShowSearch={false}
        openFilters={showAppliedFilterModal}
        screen={MobileSiftScreen.INVOICES}
        chipfilterKey={ListFilterKeys.InvoiceStatus}
      />
      <InvoiceView fromPendingView={route?.params?.isPending || false} />
      <InvoiceScreenModalGroup ref={ref} />
    </ScreenWrapper>
  );
};
