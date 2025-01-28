import { useFocusEffect } from '@react-navigation/native';
import {
  ListFilterKeys,
  MobileSiftScreen,
  clearAppliedFilter,
  dispatch,
  getMobileAppliedFilterByScreen,
  getSelectedPrincipalAccount,
  updateSelectedTransactionType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  DEFAULT_DATE_RANGE_MAP,
  FilterSelectionItemOptions,
  LedgerScreenModalGroup,
  LedgerSummary,
  LedgerView,
  MoreOptionTootlip,
  QuickLinksStackNavProps,
  SVGS,
  ScreenHeaderModalGroupRefObject,
  SearchFilterHeader,
  Strings,
  Text,
  TopHeader,
  colors,
  globalStyles
} from '@zonofi/zono-app';
import React, { useCallback, useMemo, useState } from 'react';
import { SafeAreaView, View } from 'react-native';

export const LedgerScreen: React.FC<
  QuickLinksStackNavProps<'LedgerScreen'>
> = ({ navigation }) => {
  const ref = React.useRef<ScreenHeaderModalGroupRefObject>(null);
  const showSearchModal = () => ref?.current?.showSearchModal();
  const showFilter = () => ref?.current?.showFilterModal();
  const showAppliedFilterModal = (filter: FilterSelectionItemOptions) =>
    ref?.current?.showAppliedFilterModal(filter);
  const showDownloadModal = () => ref?.current?.showDownloadModal();

  const [menuOptions, setMenuOptions] = useState(false);
  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.LEDGER)
  );
  const dateRange = useMemo(
    () =>
      appliedFilters?.dateRange ||
      DEFAULT_DATE_RANGE_MAP[MobileSiftScreen.LEDGER],
    [appliedFilters?.dateRange]
  );
  const moreOptionActionItems = [
    {
      text: Strings.DOWNLOAD,
      onPress: () => {
        setMenuOptions(false);
        showDownloadModal();
      },
      icon: <SVGS.DownloadArrow />,
    },
  ];

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSelectedTransactionType({ id: '', value: 'All' }));
      };
    }, [])
  );

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
        globalStyles.mB12,
      ]}
    >
      <TopHeader
        headerText={Strings.LEDGER}
        onGoBack={() => {
          navigation?.canGoBack() && navigation?.goBack();
        }}
        subHeaderText={selectedPrincipalAccount?.spaceName}
        onMenuOptionClick={() => setMenuOptions(!menuOptions)}
        onFilterClick={showFilter}
        onSearchClick={showSearchModal}
      />
      <View style={[globalStyles.mV2]}>
        <LedgerSummary />
      </View>
      <View style={[globalStyles.mV16, globalStyles.mB10, globalStyles.pH12]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.Transactions}
        </Text>
      </View>
      <SearchFilterHeader
        openFilters={showAppliedFilterModal}
        screen={MobileSiftScreen.LEDGER}
        chipfilterKey={ListFilterKeys.LedgerTransaction}
      />
      <LedgerView containerStyle={globalStyles.pH12} dateRange={dateRange} />
      <LedgerScreenModalGroup ref={ref} />

      <MoreOptionTootlip
        showToolTip={menuOptions}
        onClose={() => {
          setMenuOptions(false);
        }}
        tooltipItems={moreOptionActionItems}
      />
    </SafeAreaView>
  );
};
