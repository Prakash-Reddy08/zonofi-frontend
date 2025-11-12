import React, { useMemo } from 'react';
import { View } from 'react-native';
import { Text } from '../../common';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../locales';

interface CampaignScheduleCardProps {
  startDate: string;
  endDate: string;
}

export const CampaignScheduleCard: React.FC<CampaignScheduleCardProps> = ({
  startDate,
  endDate,
}) => {
  const scheduleData = useMemo(
    () => [
      {
        key: 0,
        label: 'Schedule From',
        value: startDate || '-',
      },
      {
        key: 1,
        label: 'Schedule To',
        value: endDate || '-',
      },
    ],
    [startDate, endDate]
  );

  return (
    <View>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mT16,
          globalStyles.mB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.SCHEDULE_PERIOD}
      </Text>
      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          globalStyles.gap16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {scheduleData.map((item) => (
          <View key={item.key} style={[globalStyles.gap4]}>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {item.label}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {item.value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};
