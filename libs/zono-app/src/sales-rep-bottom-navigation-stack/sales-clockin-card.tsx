import { useNavigation } from '@react-navigation/native';
import { padStart } from 'lodash';
import moment from 'moment';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  TouchableOpacity,
  View,
} from 'react-native';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import { Text } from '../common';
import { Strings, ZONOAPPROUTES } from '../constants';
import { getWorkedHours } from '../helpers';
import { useGetCurrentTime, useGetSalesClockIn } from '../hooks';
import { colors, globalStyles } from '../styles';

interface SalesClockInCardProps {
  showClockinModal: () => void;
}

export const SalesClockInCard: React.FC<SalesClockInCardProps> = ({
  showClockinModal,
}) => {
  const navigation = useNavigation();
  const { timer, startTimer } = useGetCurrentTime();

  const {
    isClockOut,
    isLoading,
    clockinTime,
    clockoutTime,
    onSalesClockinNout,
  } = useGetSalesClockIn({
    onSuccess: startTimer,
  });

  const onCardPress = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.ATTENDANCE_SCREEN,
    });
  };

  const onClockInNOut = () => {
    if (isClockOut) {
      showClockinModal();
    } else {
      onSalesClockinNout(new Date());
    }
  };

  const totalWorkedHours = React.useMemo(() => {
    const { hours, mins } = getWorkedHours(clockinTime, clockoutTime, timer);
    const formattedHours = padStart(hours.toString(), hours === 0 ? 1 : 2, '0');
    const formattedMins = padStart(mins.toString(), mins === 0 ? 1 : 2, '0');
    return `${formattedHours}:${formattedMins}h`;
  }, [clockinTime, clockoutTime, timer]);
  return (
    <View>
      <Divider style={[globalStyles.divider, globalStyles.mB12]} />
      <Pressable
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH16]}
        onPress={onCardPress}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
          <SVGS.ClockIn />
          <View style={[globalStyles.flexRow]}>
            <View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  {
                    color: colors['lightTheme'].tertiaryTextBlack,
                  },
                ]}
              >
                {moment().format('DD MMM')}
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textPrimaryGrey,
                    },
                  ]}
                >
                  {' '}
                  {moment().format('dddd')}
                </Text>
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  {
                    color: colors['lightTheme'].tertiaryTextBlack,
                  },
                ]}
              >
                {`${totalWorkedHours} / 8h`}
              </Text>
            </View>
            <SVGS.ArrowRightXS style={[globalStyles.mT2]} />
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
              {isClockOut ? Strings.CLOCK_IN : Strings.CLOCK_OUT}
            </Text>
          )}
        </TouchableOpacity>
      </Pressable>
    </View>
  );
};
