import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import moment from 'moment';
import { Strings } from '../constants';
import Icon from 'react-native-easy-icon';

interface AttendanceHistoryCardProps {
  date: string;
  index: number;
  clockin?: string;
  clockout?: string;
  workedHours?: string;
  isWeekOff?: boolean;
  totalItemsCount: number;
}

export const AttendanceHistoryCard: React.FC<AttendanceHistoryCardProps> = ({
  date,
  clockin,
  clockout,
  workedHours = '0h',
  isWeekOff = false,
  index,
  totalItemsCount,
}) => {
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
          {workedHours}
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
            (clockin ? (
              <SubText isClockin time={clockin} />
            ) : (
              <SubText isClockin />
            ))}
          {!isWeekOff &&
            !!clockin &&
            (clockout ? <SubText time={clockout} /> : <SubText />)}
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
  isClockin?: boolean;
}

const SubText: React.FC<SubTextProps> = ({
  time,
  isWeekOff = false,
  isClockin = false,
}) => {
  return time ? (
    <View style={globalStyles.flexRowAlCenter}>
      <Icon
        type={'feather'}
        name={isClockin ? 'arrow-up-right' : 'arrow-down-left'}
        size={16}
        style={{
          color: isClockin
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
        {time} {` ${isClockin ? Strings.DOT_SEPERATOR_M : ''} `}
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
          : Strings.MISSED_CLOCK_X.replace('X', isClockin ? 'In' : 'Out')}
      </Text>
    </View>
  );
};
