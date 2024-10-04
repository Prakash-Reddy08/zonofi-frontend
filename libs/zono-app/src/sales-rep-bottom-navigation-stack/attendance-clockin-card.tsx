import moment from 'moment';
import { ActivityIndicator, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import {
  HeaderWithSub,
  ThreeVerticalSectionsCard,
} from '../bottom-navigation-stack';
import { Text } from '../common';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { useGetCurrentTime, useGetSalesClockIn } from '../hooks';
import React from 'react';
import { getWorkedHours } from '../helpers';

interface AttendanceClockInCardProps {
  showClockinModal: () => void;
}

export const AttendanceClockInCard: React.FC<AttendanceClockInCardProps> = ({
  showClockinModal,
}) => {
  const { timer, startTimer } = useGetCurrentTime();
  const {
    isClockin,
    clockinTime,
    clockoutTime,
    isLoading,
    onSalesClockinNout,
  } = useGetSalesClockIn({
    onSuccess: startTimer,
  });

  const onClockInNOut = () => {
    if (isClockin) {
      onSalesClockinNout(new Date());
    } else {
      showClockinModal();
    }
  }

  const totalWorkedHours = React.useMemo(() => {
    const { hours, mins, secs } = getWorkedHours(
      clockinTime,
      clockoutTime,
      timer
    );
    return `${hours}h, ${mins}m, ${secs}s`;
  }, [timer, clockinTime, clockoutTime]);

  const section = [
    {
      header: Strings.CLOCK_IN,
      sub: clockinTime ? clockinTime : '-',
      icon: (
        <Icon
          type="feather"
          name={'arrow-up-right'}
          size={16}
          style={{
            color: colors['lightTheme'].checkGreen,
          }}
        />
      ),
    },
    {
      header: Strings.WORK_HOURS,
      sub: totalWorkedHours,
      icon: <SVGS.ClockBlack style={[globalStyles.mR2, globalStyles.mT2]} />,
    },
    {
      header: Strings.CLOCK_OUT,
      sub: clockoutTime ? clockoutTime : '-',
      icon: (
        <Icon
          type="feather"
          name={'arrow-down-left'}
          size={16}
          style={{
            color: colors['lightTheme'].danger,
          }}
        />
      ),
    },
  ];
  return (
    <ThreeVerticalSectionsCard
      containerStyles={[
        globalStyles.mH16,
        globalStyles.mV16,
        {
          borderWidth: 1,
          borderColor: colors['lightTheme'].cloudedPearl,
        },
      ]}
      firstSection={
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
            <SVGS.ClockIn />
            <View>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                  },
                ]}
              >
                {moment().format('DD MMMM')}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {moment().format('dddd')}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={onClockInNOut}
            disabled={isLoading}
            style={[
              globalStyles.alCentJcCenter,
              globalStyles.borderRd24,
              globalStyles.pV12,
              globalStyles.pH18,
              {
                backgroundColor: colors['lightTheme'].black,
              },
            ]}
          >
            {isLoading ? (
              <ActivityIndicator color={colors['lightTheme'].white} />
            ) : (
              <Text
                style={[
                  globalStyles.textAlignCenter,
                  globalStyles.ttHovesDemiBold14,
                  {
                    color: colors['lightTheme'].white,
                  },
                ]}
              >
                {isClockin ? Strings.CLOCK_OUT : Strings.CLOCK_IN}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      }
      secondSection={
        <Divider style={[globalStyles.divider, globalStyles.mV16]} />
      }
      thirdSection={
        <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
          {section.map((item, key) => (
            <HeaderWithSub {...item} key={key} isIcon isIconLeft />
          ))}
        </View>
      }
    />
  );
};
