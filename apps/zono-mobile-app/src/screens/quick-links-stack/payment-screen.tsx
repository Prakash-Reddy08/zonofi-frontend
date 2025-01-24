import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  getMobileAppliedFilterByScreen,
  getSelectedPrincipalAccount,
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  FilterSelectionItemOptions,
  globalStyles,
  hasAppliedFilters,
  PaymentSearchModal,
  PaymentSummary,
  PaymentView,
  QuickLinksStackNavProps,
  SearchFilterHeader,
  SmartFilter,
  SmartFilterRef,
  Strings,
  Text,
  TopHeader,
} from '@zonofi/zono-app';
import React from 'react';
import { SafeAreaView, View } from 'react-native';

export const PaymentScreen: React.FC<
  QuickLinksStackNavProps<'PaymentScreen'>
> = ({ navigation }) => {
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<SmartFilterRef>(null);

  const showSearchModal = () => searchModalRef?.current?.present();
  const showFilter = () => filterModalRef?.current?.openFilterModal();
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.PAYMENTS)
  );

  const openAppliedFilter = (filter: FilterSelectionItemOptions) => {
    filterModalRef?.current?.openFilterModal();
    filterModalRef?.current?.setFilterPage(filter);
  };

  const isFilterApplied = hasAppliedFilters(
    MobileSiftScreen.PAYMENTS,
    appliedFilters,
    [ListFilterKeys.PaymentStatus]
  );

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.PAYMENTS}
        subHeaderText={selectedPrincipal?.spaceName ?? '-'}
        onGoBack={() => {
          navigation?.canGoBack() && navigation?.goBack();
        }}
        onSearchClick={showSearchModal}
        onFilterClick={showFilter}
      />
      <View>
        <PaymentSummary />
      </View>
      <View style={[globalStyles.mV16, globalStyles.mB10, globalStyles.pH12]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.PAYMENTS}
        </Text>
        <SearchFilterHeader
          isShowSearch={false}
          openFilters={openAppliedFilter}
          screen={MobileSiftScreen.PAYMENTS}
          chipfilterKey={ListFilterKeys.PaymentStatus}
        />
      </View>
      <PaymentView />
      <PaymentSearchModal ref={searchModalRef} />
      <SmartFilter
        ref={filterModalRef}
        listFilterFields={[ListFilterKeys.PaymentStatus]}
        hideFilters={isFilterApplied ? [] : [ListFilterKeys.PaymentStatus]}
        screen={MobileSiftScreen.PAYMENTS}
      />
    </SafeAreaView>
  );
};
