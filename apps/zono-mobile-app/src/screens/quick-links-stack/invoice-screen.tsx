import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  AppliedFilters,
  ActionsHeader,
  ScreenHeaderModalGroupRefObject,
  Strings,
  Toast,
  colors,
  globalStyles,
  InvoiceSummary,
  InvoiceView,
  InvoiceScreenModalGroup,
  ZonoDistributorHomeScreenHeader,
} from '@zonofi/zono-app';
import React, { useCallback, useState } from 'react';
import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';
import {
  clearAppliedFilter,
  dispatch,
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';

export const InvoiceScreen: React.FC<
  QuickLinksStackNavProps<'InvoiceScreen'>
> = ({ navigation }) => {
  const ref = React.useRef<ScreenHeaderModalGroupRefObject>(null);

  const showSearchModal = () => ref?.current?.showSearchModal();
  const showFilter = () => ref?.current?.showFilterModal();

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });
  const [openDateRange, setOpenDateRange] = useState(false);

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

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

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].tertiary },
      ]}
    >
      <ZonoDistributorHomeScreenHeader
        headerText={Strings.INVOICES}
        subHeaderText={selectedPrincipalAccount?.spaceName ?? '-'}
        goBack={() => {
          navigation?.canGoBack && navigation?.goBack();
        }}
        tabBarConfig={{
          handlePresentSearchModalPress: showSearchModal,
          handlePresentModalPress: showFilter,
        }}
        showSearch={true}
        showFilter={true}
      />
      <AppliedFilters openFilters={showFilter} />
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
            `\n${
              moment(dateRange.startDate).format('DD MMMM').split(' ')[0] +
              ' ' +
              moment(dateRange.startDate)
                .format('DD MMMM')
                .split(' ')[1]
                ?.slice(0, 4)
            }-${
              moment(dateRange.endDate).format('DD MMMM').split(' ')[0] +
              ' ' +
              moment(dateRange.endDate)
                .format('DD MMMM')
                .split(' ')[1]
                ?.slice(0, 4)
            }`
          )}
        </Text>
        <TouchableOpacity onPress={() => setOpenDateRange(true)}>
          <Text
            style={[
              globalStyles.poppinSemiBold14,
              { color: colors['lightTheme'].textFour },
            ]}
          >
            {Strings.CHANGE_DATE}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={[globalStyles.mV6]}>
        <InvoiceSummary dateRange={dateRange} />
      </View>
      <InvoiceView dateRange={dateRange} />
      <InvoiceScreenModalGroup ref={ref} dateRange={dateRange} />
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
