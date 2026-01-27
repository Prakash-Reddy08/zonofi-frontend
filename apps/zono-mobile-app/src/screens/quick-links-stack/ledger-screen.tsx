import { ListFilterKeys, MobileSiftScreen } from '@zonofi/seller-rtk-store';
import {
  FilterSelectionItemOptions,
  LedgerScreenModalGroup,
  LedgerSummary,
  LedgerView,
  MoreOptionTootlip,
  QuickLinksStackNavProps,
  SVGS,
  ScreenWrapper,
  SearchFilterHeader,
  Strings,
  Text,
  TopHeader,
  colors,
  globalStyles,
  useLedgerScreen,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';

export const LedgerScreen: React.FC<
  QuickLinksStackNavProps<'LedgerScreen'>
> = ({ navigation }) => {
  const {
    headerModalRef,
    paymentModalRef,
    headerModals,
    menuOptions,
    setMenuOptions,
    summaryVM,
    summaryLoading,
    ledgerList,
    config,
    nextPage,
    refreshing,
    onRefresh,
    openPaymentDetails,
    paymentDetailsResponse,
    selectedPrincipal,
  } = useLedgerScreen();

  const moreOptionActionItems = [
    {
      text: Strings.DOWNLOAD,
      icon: <SVGS.DownloadArrow />,
      onPress: () => {
        setMenuOptions(false);
        headerModals.showDownload();
      },
    },
  ];

  return (
    <ScreenWrapper
      containerStyle={[
        { backgroundColor: colors['lightTheme'].background },
        globalStyles.mB12,
      ]}
    >
      {/* ───────────── Header ───────────── */}
      <TopHeader
        headerText={Strings.LEDGER}
        subHeaderText={selectedPrincipal?.spaceName}
        onGoBack={() => navigation.canGoBack() && navigation.goBack()}
        onMenuOptionClick={() => setMenuOptions(!menuOptions)}
        onFilterClick={headerModals.showFilter}
        onSearchClick={headerModals.showSearch}
      />
      {/* ───────────── Summary ───────────── */}
      <View style={globalStyles.mV2}>
        <LedgerSummary summaryVM={summaryVM} isLoading={summaryLoading} />
      </View>
      <View style={[globalStyles.mB8, globalStyles.pH12]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.TRANSACTIONS}
        </Text>
      </View>
      <SearchFilterHeader
        openFilters={(filter: FilterSelectionItemOptions) =>
          headerModals.showAppliedFilter(filter)
        }
        screen={MobileSiftScreen.LEDGER}
        chipfilterKey={ListFilterKeys.LedgerTransaction}
      />

      {/* ───────────── Ledger list ───────────── */}
      <LedgerView
        data={ledgerList}
        loadingConfig={config}
        onEndReached={nextPage}
        refreshing={refreshing}
        onRefresh={onRefresh}
        onPaymentPress={openPaymentDetails}
        containerStyle={globalStyles.pH12}
        paymentModalRef={paymentModalRef}
        paymentDetailsResponse={paymentDetailsResponse}
      />

      {/* ───────────── Modals ───────────── */}
      <LedgerScreenModalGroup ref={headerModalRef} />
      <MoreOptionTootlip
        showToolTip={menuOptions}
        onClose={() => setMenuOptions(false)}
        tooltipItems={moreOptionActionItems}
      />
    </ScreenWrapper>
  );
};
