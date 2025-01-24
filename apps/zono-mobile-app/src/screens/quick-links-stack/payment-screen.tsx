import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  getSelectedPrincipalAccount,
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  globalStyles,
  PaymentSearchModal,
  PaymentSummary,
  PaymentView,
  QuickLinksStackNavProps,
  SearchFilterHeader,
  SmartFilter,
  SmartFilterRef,
  Strings,
  TopHeader,
} from '@zonofi/zono-app';
import React from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';

export const PaymentScreen: React.FC<
  QuickLinksStackNavProps<'PaymentScreen'>
> = ({ navigation }) => {
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<SmartFilterRef>(null);

  const showSearchModal = () => searchModalRef?.current?.present();
  const showFilter = () => filterModalRef?.current?.openFilterModal();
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
      />
      <View style={{ height: 'auto' }}>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[globalStyles.flexRow]}
        >
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.mH12,
              globalStyles.mT16,
              globalStyles.mB8,
            ]}
          >
            <SearchFilterHeader
              openFilters={showFilter}
              screen={MobileSiftScreen.PAYMENTS}
              chipfilterKey={ListFilterKeys.PaymentStatus}
            />
          </View>
        </ScrollView>
      </View>
      <View style={[globalStyles.mV6]}>
        <PaymentSummary />
      </View>
      {/* <View style={[globalStyles.mV16, globalStyles.mB10, globalStyles.pH12]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.PAYMENTS}
        </Text>
      </View> */}
      <PaymentView />
      <PaymentSearchModal ref={searchModalRef} />
      <SmartFilter
        ref={filterModalRef}
        listFilterFields={[ListFilterKeys.PaymentStatus]}
        hideFilters={[ListFilterKeys.PaymentStatus]}
        screen={MobileSiftScreen.PAYMENTS}
      />
    </SafeAreaView>
  );
};
