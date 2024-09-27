import { ScrollView, View } from 'react-native';
import { QuickLinksStackNavProps } from '../../navigation';
import React from 'react';
import {
  AppliedFilters,
  colors,
  DateRangeButton,
  globalStyles,
  PaymentSearchModal,
  PaymentSummary,
  PaymentView,
  RNSmartFilter,
  Strings,
  Text,
  TopHeader,
} from '@zonofi/zono-app';
import moment from 'moment';
import {
  getSelectedPrincipalAccount,
  ListInputItemOptions,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SafeAreaView } from 'react-native';
import { DatePickerModal } from 'react-native-paper-dates';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const PaymentScreen: React.FC<
  QuickLinksStackNavProps<'PaymentScreen'>
> = ({ navigation }) => {
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);

  const showSearchModal = () => searchModalRef?.current?.present();
  const showFilter = () => filterModalRef?.current?.present();
  const [datesChanged, setDatesChanged] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });
  const [openDateRange, setOpenDateRange] = React.useState(false);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDatesChanged(true);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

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
        <PaymentSummary dateRange={dateRange} />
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
      <PaymentView
        dateRange={dateRange}
        datesChanged={datesChanged}
        setDatesChanged={setDatesChanged}
      />
      <PaymentSearchModal ref={searchModalRef} dateRange={dateRange} />
      <RNSmartFilter
        ref={filterModalRef}
        listInputItemOptions={[ListInputItemOptions.paymentStatus]}
      />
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
