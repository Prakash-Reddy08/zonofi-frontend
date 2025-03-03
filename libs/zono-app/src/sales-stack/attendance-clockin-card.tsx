import moment from 'moment';
import React from 'react';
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
import {
  useCheckLocation,
  useGetClockinTime,
  useGetSalesClockIn,
} from '../hooks';
import { colors, globalStyles } from '../styles';

interface AttendanceClockInCardProps {
  showClockinModal: () => void;
  onSuccess?: () => void;
}

export const AttendanceClockInCard: React.FC<AttendanceClockInCardProps> = ({
  showClockinModal,
  onSuccess,
}) => {
  const {
    isClockOut,
    clockinTime,
    clockoutTime,
    lastClockin,
    isLoading,
    totalWorkingHours,
  } = useGetSalesClockIn({
    onSuccess: () => onSuccess?.(),
  });

  const { hours, mins } = useGetClockinTime(
    clockinTime as string,
    clockoutTime as string,
    totalWorkingHours,
    lastClockin as string
  );
  const { checkLocationPermission } = useCheckLocation({
    onSuccess: () => {
      showClockinModal();
    },
  });

  const totalWorkedHours = React.useMemo(() => {
    return `${hours}h, ${mins}m`;
  }, [hours, mins]);

  const section = [
    {
      header: Strings.CLOCK_IN,
      sub: lastClockin ? moment(lastClockin).format('HH:mm:ss') : '-',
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
      sub: clockoutTime ? moment(clockoutTime).format('HH:mm:ss') : '-',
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
            onPress={checkLocationPermission}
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
                {isClockOut ? Strings.CLOCK_IN : Strings.CLOCK_OUT}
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
