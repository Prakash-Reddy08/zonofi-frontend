import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  AppliedFilters,
  ActionsHeader,
  LedgerScreenModalGroup,
  ScreenHeaderModalGroupRefObject,
  LedgerSummary,
  LedgerView,
  Strings,
  Toast,
  colors,
  globalStyles,
  ComingSoonPlaceholder,
  AppName,
  TopHeader,
  SVGS,
  DateRangeButton,
  MoreOptionTootlip,
} from '@zonofi/zono-app';
import React, { useState } from 'react';
import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';
import UltimateConfig from 'react-native-ultimate-config';
import { getSelectedPrincipal, useAppSelector } from '@zonofi/seller-rtk-store';

export const LedgerScreen: React.FC<
  QuickLinksStackNavProps<'LedgerScreen'>
> = ({ navigation }) => {
  const ref = React.useRef<ScreenHeaderModalGroupRefObject>(null);

  const showSearchModal = () => ref?.current?.showSearchModal();
  const showFilter = () => ref?.current?.showFilterModal();
  const showDownloadModal = () => ref?.current?.showDownloadModal();

  const [menuOptions, setMenuOptions] = useState(false);

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipal);

  const [transactionsRange, setTransactionRange] = useState('Last 1 Month');

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });
  const [openDateRange, setOpenDateRange] = useState(false);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
      setTransactionRange(
        `${moment(startDate).format('D MMM')} - ${moment(endDate).format(
          'D MMM'
        )}`
      );
    },
    [setOpenDateRange, setDateRange]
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
          navigation?.canGoBack && navigation?.goBack();
        }}
        subHeaderText={selectedPrincipalAccount.spaceName}
        showMenuOptions
        onMenuOptionClick={() => setMenuOptions(!menuOptions)}
        onFilterClick={showFilter}
        onSearchClick={showSearchModal}
        showSearch={true}
        showFilter={true}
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
            <DateRangeButton
              onPress={() => {
                setOpenDateRange(true);
              }}
              dateRange={dateRange}
            />
            <AppliedFilters openFilters={showFilter} />
          </View>
        </ScrollView>
      </View>
      <View style={[globalStyles.mV6]}>
        <LedgerSummary dateRange={dateRange} />
      </View>
      <View style={[globalStyles.mV16, globalStyles.mB10, globalStyles.pH16]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.Transactions}
        </Text>
      </View>
      <LedgerView dateRange={dateRange} />
      <LedgerScreenModalGroup ref={ref} dateRange={dateRange} />
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
        saveLabel="apply"
      />
      <MoreOptionTootlip
        showToolTip={menuOptions}
        onClose={() => {
          setMenuOptions(false);
        }}
        tooltipItems={moreOptionActionItems}
      />
      <Toast />
    </SafeAreaView>
  );
};
