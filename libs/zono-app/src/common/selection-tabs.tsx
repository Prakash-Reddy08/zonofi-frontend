import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';

interface SelectedTabData {
  id: number;
  title: string;
  isSelected: boolean;
}

interface SelectionTabsProps {
  selectionTabs: SelectedTabData[];
  onSelectedTabPress: (item: SelectedTabData) => void;
}

export const SelectionTabs: React.FC<SelectionTabsProps> = ({
  selectionTabs,
  onSelectedTabPress,
}) => {
  return (
    <View
      style={[
        globalStyles.pH16,
        globalStyles.pB12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.borderRd6,
          { backgroundColor: colors['lightTheme'].snowColor },
        ]}
      >
        {selectionTabs.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.7}
            onPress={() => onSelectedTabPress(item)}
            style={[
              // globalStyles.flex1,
              globalStyles.pH30,
              globalStyles.pV8,
              item.isSelected && globalStyles.m3,
              item.isSelected && globalStyles.borderRd6,
              {
                backgroundColor: item.isSelected
                  ? colors['lightTheme'].black
                  : undefined,
              },
            ]}
            disabled={item.isSelected}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                globalStyles.textAlignCenter,
                {
                  color: item.isSelected
                    ? colors['lightTheme'].white
                    : colors['lightTheme'].ironGray,
                },
              ]}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
