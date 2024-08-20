import { useCallback, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  ACTUAL_WIDTH,
  Divider,
  SVGS,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  LedgerView,
} from '@zonofi/zono-app';
import moment from 'moment';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { SellerActionStackNavProps } from 'apps/zono-mobile-app/src/navigation';
import { DatePickerModal } from 'react-native-paper-dates';

export const SendLedgerScreen: React.FC<
  SellerActionStackNavProps<'SendLedgerScreen'>
> = ({ navigation, route }) => {
  const channel = useAppSelector(getCurrentChannel);
  const { channelName } = channel || {};

  const [openDateRange, setOpenDateRange] = useState(false);
  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });

  const onDismiss = useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = useCallback(
    //@ts-ignore
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.SEND_LEDGER}
        onGoBack={navigation.canGoBack() && navigation.goBack}
        subHeaderText={`${Strings.THREADS} / ${channelName}`}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.7}
        truncateText={false}
      />
      <Divider style={[globalStyles.divider]} />
      <View
        style={[
          globalStyles.pV12,
          globalStyles.pH16,
          globalStyles.flexRowAlCenterJcSpaceBetn,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          <SVGS.CalendarIcon />
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >
            {`  ${Strings.X.replace(
              'X',
              `${moment(dateRange.startDate).format('MMMM DD YYYY')} - ${moment(
                dateRange.endDate
              ).format('MMMM DD YYYY')}`
            )}`}
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => {
            setOpenDateRange(true);
          }}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              {
                color: colors['lightTheme'].brandiesBlue,
              },
            ]}
          >
            {Strings.CHANGE}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[globalStyles.pH16, globalStyles.mB10, globalStyles.mT14]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            {
              color: colors['lightTheme'].black,
            },
          ]}
        >
          {Strings.Transactions}
        </Text>
      </View>

      <LedgerView
        dateRange={dateRange}
        containerStyle={globalStyles.pH18}
        shimmerWidth={ACTUAL_WIDTH * 0.9}
        chipsRequired={false}
        screen="thread"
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
    </View>
  );
};
