import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import React from 'react';

interface CampaignWeeklyRecurrenceCardProps {
  data: { label: string; value: string }[];
  selectedItems: string[];
  onPress: (item: { label: string; value: string }) => void;
}

export const CampaignWeeklyRecurrenceCard: React.FC<
  CampaignWeeklyRecurrenceCardProps
> = ({ data, selectedItems, onPress }) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.gap6,
        globalStyles.mT10,
      ]}
    >
      {data.map((day) => (
        <TouchableOpacity
          activeOpacity={0.7}
          key={day.value}
          style={[
            globalStyles.borderRd50,
            globalStyles.borderWidth1,
            globalStyles.alCentJcCenter,
            {
              borderColor: colors['lightTheme'].dimGray,
              width: 28,
              height: 28,
              backgroundColor: selectedItems.includes(day.value)
                ? colors['lightTheme'].black
                : 'transparent',
            },
          ]}
          onPress={() => onPress(day)}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              {
                color: selectedItems.includes(day.value)
                  ? colors['lightTheme'].white
                  : colors['lightTheme'].black,
              },
            ]}
          >
            {day.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
