import React from 'react';
import { View, Text } from 'react-native';
import moment from 'moment';
import { DateTimePickerComp } from './date-time-picker-component';
import { SVGS } from '../../assets';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH } from '../../constants';
import { Strings } from '../../locales';

interface ScheduleDateTimePickerProps {
  schedule: {
    startDate: string | undefined;
    endDate: string | undefined;
    startTime: string;
    endTime: string;
  };
  toggleDateModal: (isStart: boolean) => void;
  toggleTimeModal: (isStart: boolean) => void;
  errorMessage: string | undefined;
  dateCompWidth?: number;
  timeCompWidth?: number;
}

export const ScheduleDateTimePicker = ({
  schedule,
  toggleDateModal,
  toggleTimeModal,
  errorMessage,
  dateCompWidth = ACTUAL_WIDTH * 0.56,
  timeCompWidth = ACTUAL_WIDTH * 0.32,
}: ScheduleDateTimePickerProps) => {
  return (
    <View>
      {['Start', 'End'].map((type) => (
        <View key={type}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              globalStyles.mB4,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {`${type} ${Strings.DATE_TIME}`}
          </Text>
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              type === 'Start' && globalStyles.mB16,
            ]}
          >
            <DateTimePickerComp
              label={`${type} Date`}
              value={
                schedule[`${type.toLowerCase()}Date`]
                  ? moment(schedule[`${type.toLowerCase()}Date`]).format(
                      'DD MMM YYYY',
                    )
                  : undefined
              }
              icon={<SVGS.CalendarIcon />}
              onPress={() => toggleDateModal(type === 'Start')}
              width={dateCompWidth}
            />
            <DateTimePickerComp
              label={`${type} Time`}
              value={schedule[`${type.toLowerCase()}Time`]}
              icon={<SVGS.ClockBlack />}
              onPress={() => toggleTimeModal(type === 'Start')}
              width={timeCompWidth}
            />
          </View>
        </View>
      ))}

      {errorMessage && (
        <View style={[globalStyles.flexRowAlCenter, globalStyles.pT5]}>
          <SVGS.Warning />
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.mL4,
              { color: colors['lightTheme'].red70Opacity },
            ]}
          >
            {errorMessage}
          </Text>
        </View>
      )}
    </View>
  );
};
