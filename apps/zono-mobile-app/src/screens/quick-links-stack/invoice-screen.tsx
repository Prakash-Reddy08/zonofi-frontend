import { SafeAreaView, Text, TouchableOpacity, View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  AppliedFilters,
  ScreenHeaderModalGroupRefObject,
  Strings,
  Toast,
  colors,
  globalStyles,
  InvoiceSummary,
  InvoiceView,
  InvoiceScreenModalGroup,
  TopHeader,
} from '@zonofi/zono-app';
import React, { useCallback, useState } from 'react';
import moment from 'moment';
import { DatePickerModal } from 'react-native-paper-dates';
import {
  clearAppliedFilter,
  dispatch,
  getSelectedPrincipalAccount,
  useAppSelector,
  ListInputItemOptions,
  updateListInputItem,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';

export const InvoiceScreen: React.FC<
  QuickLinksStackNavProps<'InvoiceScreen'>
> = ({ navigation, route }) => {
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

  React.useEffect(() => {
    if (route.params?.isPending) {
      const invoiceStatusFilterList = [
        { id: 'PD', value: 'Paid', selected: false, eitherOr: true },
        {
          id: 'P',
          value: 'Pending',
          // need to update this if isPending is true
          selected: true,
          eitherOr: true,
        },
        {
          id: 'PP',
          value: 'Partially paid',
          selected: false,
          eitherOr: true,
        },
        {
          id: 'C',
          value: 'Cancelled',
          selected: false,
          eitherOr: true,
        },
        {
          id: 'OD',
          value: 'Over due',
          selected: false,
          eitherOr: true,
        },
        {
          id: 'UD',
          value: 'Un Paid',
          selected: false,
          eitherOr: true,
        },
      ];

      dispatch(
        updateListInputItem({
          value: invoiceStatusFilterList,
          key: ListInputItemOptions.invoiceStatus,
        })
      );
    }
  }, []);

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
        { backgroundColor: colors['lightTheme'].background },
      ]}
    >
      <TopHeader
        headerText={Strings.INVOICES}
        subHeaderText={selectedPrincipalAccount?.spaceName ?? '-'}
        onGoBack={() => {
          navigation?.canGoBack && navigation?.goBack();
        }}
        onSearchClick={showSearchModal}
        onFilterClick={showFilter}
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
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {Strings.DATE_RANGE_X.replace(
            'X',
            `\n${
              moment(dateRange.startDate).format('DD MMM').split(' ')[0] +
              ' ' +
              moment(dateRange.startDate)
                .format('DD MMM')
                .split(' ')[1]
                ?.slice(0, 4)
            }-${
              moment(dateRange.endDate).format('DD MMM').split(' ')[0] +
              ' ' +
              moment(dateRange.endDate)
                .format('DD MMM')
                .split(' ')[1]
                ?.slice(0, 4)
            }`
          )}
        </Text>
        <TouchableOpacity onPress={() => setOpenDateRange(true)}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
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
