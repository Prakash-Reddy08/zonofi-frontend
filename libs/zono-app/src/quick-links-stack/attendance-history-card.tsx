import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import moment from 'moment';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';
import { useGetWorkedHours } from '../hooks';
import { TotalWorkingHours } from '@zonofi/seller-rtk-store';

interface AttendanceHistoryCardProps {
  date: string;
  index: number;
  clockIn?: string;
  clockOut?: string;
  isWeekOff?: boolean;
  totalItemsCount: number;
  totalWorkingHours: TotalWorkingHours;
}

export const AttendanceHistoryCard: React.FC<AttendanceHistoryCardProps> = ({
  date,
  clockIn,
  clockOut,
  isWeekOff = false,
  index,
  totalItemsCount,
  totalWorkingHours,
}) => {
  const { hours, mins, isToday } = useGetWorkedHours(
    clockIn as string,
    clockOut as string,
    {
      hours: 0,
      minutes: 0,
    },
    date
  );

  return (
    <View
      style={[
        globalStyles.pH16,
        globalStyles.gap2,
        index === 0 && [globalStyles.pT16, globalStyles.borderRdTop12],
        index === totalItemsCount - 1 && [
          globalStyles.pB16,
          globalStyles.borderRdBottom12,
        ],
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.borderRdTop12,
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {moment(date).format('DD MMMM')}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {!isToday && !clockOut
            ? '-'
            : `${hours}:${mins.toString().padStart(2, '0')}h`}
        </Text>
      </View>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={globalStyles.flexRowAlCenter}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: colors['lightTheme'].textSecondary,
              },
            ]}
          >
            {moment(date).format('dddd')} {` ${Strings.DOT_SEPERATOR_M} `}
          </Text>
          {isWeekOff && <SubText isWeekOff />}
          {!isWeekOff &&
            (clockIn ? (
              <SubText isclockIn time={clockIn} />
            ) : (
              <SubText isclockIn />
            ))}
          {!isWeekOff &&
            !!clockIn &&
            (clockOut ? <SubText time={clockOut} /> : <SubText />)}
        </View>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            {
              color: colors['lightTheme'].textSecondary,
            },
          ]}
        >
          {Strings.WORKED}
        </Text>
      </View>
    </View>
  );
};

interface SubTextProps {
  time?: string;
  isWeekOff?: boolean;
  isclockIn?: boolean;
}

const SubText: React.FC<SubTextProps> = ({
  time,
  isWeekOff = false,
  isclockIn = false,
}) => {
  return time ? (
    <View style={globalStyles.flexRowAlCenter}>
      <Icon
        type={'feather'}
        name={isclockIn ? 'arrow-up-right' : 'arrow-down-left'}
        size={16}
        style={{
          color: isclockIn
            ? colors['lightTheme'].checkGreen
            : colors['lightTheme'].danger,
        }}
      />

      <Text
        style={[
          globalStyles.ttHovesMedium12,
          {
            color: colors['lightTheme'].textSecondary,
          },
        ]}
      >
        {moment(time).format('HH:mm:ss')}{' '}
        {` ${isclockIn ? Strings.DOT_SEPERATOR_M : ''} `}
      </Text>
    </View>
  ) : (
    <View
      style={[
        globalStyles.borderRd2,
        globalStyles.pH4,
        globalStyles.pV2,
        {
          backgroundColor:
            colors['lightTheme'][isWeekOff ? 'lavenderMist' : 'red20'],
        },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium10,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {isWeekOff
          ? Strings.WEEK_OFF
          : Strings.MISSED_CLOCK_X.replace('X', isclockIn ? 'In' : 'Out')}
      </Text>
    </View>
  );
};
