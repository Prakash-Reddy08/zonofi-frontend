import {
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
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
  MoreOptionsPopup,
  SVGS,
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
} from '@zonofi/zono-app';
import React, { useState } from 'react';
import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';
import UltimateConfig from 'react-native-ultimate-config';

export const LedgerScreen: React.FC<
  QuickLinksStackNavProps<'LedgerScreen'>
> = ({ navigation }) => {
  const ref = React.useRef<ScreenHeaderModalGroupRefObject>(null);

  const showSearchModal = () => ref?.current?.showSearchModal();
  const showFilter = () => ref?.current?.showFilterModal();
  const showDownloadModal = () => ref?.current?.showDownloadModal();

  const [menuOptions, setMenuOptions] = useState(false);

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

  if (UltimateConfig.APP === AppName.PHARMCONNECT) {
    return (
      <SafeAreaView
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].tertiary },
        ]}
      >
        <ActionsHeader
          title={Strings.LEDGER}
          goBack={() => navigation.goBack()}
        />
        <ComingSoonPlaceholder featureName={Strings.LEDGER} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.LEDGER}
        subHeaderText={`${transactionsRange} Transactions`}
        onGoBack={() => {
          navigation?.canGoBack && navigation?.goBack();
        }}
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
            <TouchableOpacity
              onPress={() => setOpenDateRange(true)}
              style={[
                globalStyles.borderRd20,
                globalStyles.flexRowAlCenterJcCenter,
                globalStyles.p6,
                globalStyles.pH14,
                {
                  borderWidth: 1,
                  borderColor: colors['lightTheme'].black,
                  backgroundColor: colors['lightTheme'].white,
                },
              ]}
            >
              <SVGS.CalendarIcon />
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: colors['lightTheme'].black,
                  },
                ]}
              >
                {'  '}
                {Strings.DATE_X.replace(
                  'X',
                  `${moment(dateRange.startDate).format('MMMM D')} - ${moment(
                    dateRange.endDate
                  ).format('MMMM D')}`
                )}
              </Text>
            </TouchableOpacity>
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
      {menuOptions && (
        <MoreOptionsPopup
          screen="ledgerDetails"
          onDownloadClick={showDownloadModal}
          backDropStyles={{ backgroundColor: 'transparent' }}
          handleClickBackdrop={() => setMenuOptions(!menuOptions)}
          containerStyles={{
            alignSelf: 'flex-end',
            top: 60,
            bottom: 'none',
            width: ACTUAL_WIDTH * 0.5,
            right: ACTUAL_WIDTH * 0.03,
          }}
        />
      )}
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
        saveLabel="save"
      />
      <Toast />
    </SafeAreaView>
  );
};
