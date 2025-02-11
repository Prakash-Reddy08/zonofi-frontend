import { useNavigation } from '@react-navigation/native';
import { padStart } from 'lodash';
import moment from 'moment';
import React from 'react';
import { SVGS } from '../assets';
import { ActionCard, Text } from '../common';
import { Strings, ZONOAPPROUTES } from '../constants';
import { useGetClockinTime, useGetSalesClockIn } from '../hooks';
import { colors, globalStyles } from '../styles';

interface SalesClockInCardProps {
  showClockinModal: () => void;
}

export const SalesClockInCard: React.FC<SalesClockInCardProps> = ({
  showClockinModal,
}) => {
  const navigation = useNavigation();

  const {
    isClockOut,
    isLoading,
    clockinTime,
    clockoutTime,
    totalWorkingHours,
    lastClockin,
    onSalesClockinNout,
  } = useGetSalesClockIn({});
  const { hours, mins } = useGetClockinTime(
    clockinTime as string,
    clockoutTime as string,
    totalWorkingHours,
    lastClockin as string
  );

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
    const formattedHours = padStart(hours.toString(), hours === 0 ? 1 : 2, '0');
    const formattedMins = padStart(mins.toString(), mins === 0 ? 1 : 2, '0');
    return `${formattedHours}:${formattedMins}h`;
  }, [hours, mins]);

  return (
    <ActionCard
      showDivider={true}
      onCardPress={onCardPress}
      leftIcon={<SVGS.ClockIn />}
      primaryText={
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
      }
      secondaryText={`${totalWorkedHours} / 8h`}
      actionButtonText={isClockOut ? Strings.CLOCK_IN : Strings.CLOCK_OUT}
      actionButtonVariant={'filled'}
      onActionPress={onClockInNOut}
      isLoading={isLoading}
    />
  );
};
