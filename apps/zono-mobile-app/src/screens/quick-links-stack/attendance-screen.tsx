import { FlashList } from '@shopify/flash-list/src';
import {
    AttendanceClockInCard,
    AttendanceHistoryCard,
    colors,
    globalStyles,
    Strings,
    Text,
    TopHeader,
} from '@zonofi/zono-app';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { QuickLinksStackNavProps } from '../../navigation';

const attendanceMockData = [
  {
    date: '2024-10-03T12:34:56+05:30',
    clockin: '10:24 AM',
    clockout: '06: 48 PM',
    workedHours: '07:38h',
  },
  { date: '2024-10-04T12:34:56+05:30' },
  {
    date: '2024-10-05T12:34:56+05:30',
    isWeekOff: true,
  },
  {
    date: '2024-10-06T12:34:56+05:30',
    isWeekOff: true,
  },
  {
    date: '2024-10-07T12:34:56+05:30',
    clockin: '10:24 AM',
    clockout: '06:48 PM',
    workedHours: '07:38h',
  },
  {
    date: '2024-10-08T12:34:56+05:30',
    clockin: '10:24 AM',
    workedHours: '07:38h',
  },
];
export const AttendanceScreen: React.FC<
  QuickLinksStackNavProps<'AttendanceScreen'>
> = ({ navigation }) => {
  const showClockinModal = () => {};

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.ATTENDANCE}
        onGoBack={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
      />

      <AttendanceClockInCard showClockinModal={showClockinModal} />
      <Text
        style={[
          globalStyles.mH16,
          globalStyles.mB16,
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {Strings.HISTORY.toUpperCase()}
      </Text>
      <View style={[globalStyles.flex1, globalStyles.mH16]}>
        <FlashList
          data={attendanceMockData}
          renderItem={({ item, index }) => {
            return (
              <AttendanceHistoryCard
                {...item}
                index={index}
                totalItemsCount={attendanceMockData?.length || 0}
              />
            );
          }}
          ItemSeparatorComponent={() => (
            <View
              style={[
                globalStyles.pV16,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <Divider style={[globalStyles.divider]} />
            </View>
          )}
          keyExtractor={(_, index) => `${index}`}
          ListEmptyComponent={<ActivityIndicator size={'large'} />}
          showsVerticalScrollIndicator={false}
          estimatedItemSize={20}
        />
      </View>
    </View>
  );
};
