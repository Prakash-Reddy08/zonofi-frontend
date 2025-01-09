import { SafeAreaView, ScrollView, View } from 'react-native';
import { QuickLinksStackNavProps } from '@zonofi/zono-app';
import {
  AppliedFilters,
  ScreenHeaderModalGroupRefObject,
  Strings,
  colors,
  globalStyles,
  InvoiceSummary,
  InvoiceView,
  InvoiceScreenModalGroup,
  TopHeader,
  DateRangeButton,
  Text,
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
  updateSelectedInvoiceStatus,
  getWorkspace,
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
  const workspaceName = useAppSelector(getWorkspace)?.spaceName;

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
        dispatch(updateSelectedInvoiceStatus({ id: '', value: 'All' }));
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
        subHeaderText={
          selectedPrincipalAccount?.spaceName || workspaceName || ''
        }
        onGoBack={() => {
          navigation?.canGoBack() && navigation?.goBack();
        }}
        onSearchClick={showSearchModal}
        onFilterClick={showFilter}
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
              dateRange={dateRange}
              onPress={() => {
                setOpenDateRange(true);
              }}
            />
            <AppliedFilters openFilters={showFilter} />
          </View>
        </ScrollView>
      </View>
      <View style={[globalStyles.mV6]}>
        <InvoiceSummary dateRange={dateRange} />
      </View>
      <View style={[globalStyles.mV16, globalStyles.mB10, globalStyles.pH12]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.Transactions}
        </Text>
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
        saveLabel="apply"
      />
    </SafeAreaView>
  );
};
