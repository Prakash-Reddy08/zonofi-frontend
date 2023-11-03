import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  AppliedFilters,
  LedgerHeader,
  LedgerScreenModalGroup,
  LedgerScreenModalGroupRefObject,
  LedgerSummary,
  LedgerView,
  Strings,
  Toast,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React, { useState } from 'react';
import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';

export const LedgerScreen: React.FC<
  QuickLinksStackNavProps<'LedgerScreen'>
> = ({ navigation }) => {
  const ref = React.useRef<LedgerScreenModalGroupRefObject>(null);

  const showSearchModal = () => ref?.current?.showSearchModal();
  const showFilter = () => ref?.current?.showFilterModal();
  const showDownloadModal = () => ref?.current?.showDownloadModal();

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().toString(),
  });
  const [openDateRange, setOpenDateRange] = useState(false);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].tertiary },
      ]}
    >
      <AppliedFilters
        openFilters={() => {
          showFilter();
        }}
      />
      <LedgerHeader
        goBack={() => navigation.goBack()}
        showDownloadModal={showDownloadModal}
        showFilter={showFilter}
        showSearchModal={showSearchModal}
      />
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.mH12,
          globalStyles.mT16,
          globalStyles.mB8,
        ]}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold14,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {Strings.DATE_RANGE_X.replace(
            'X',
            `${moment(dateRange.startDate).format('D MMM')} - ${moment(
              dateRange.endDate
            ).format('D MMM')}`
          )}
        </Text>
        <TouchableOpacity onPress={() => setOpenDateRange(true)}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            {Strings.CHANGE_DATE}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={[globalStyles.mV6]}>
        <LedgerSummary dateRange={dateRange} />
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
        saveLabel="save"
      />
      <Toast />
    </SafeAreaView>
  );
};
