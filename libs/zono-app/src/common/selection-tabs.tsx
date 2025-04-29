import React from 'react';
import { View, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { Text, TouchableEvent } from '../common';
import { colors, globalStyles } from '../styles';
import { TrackEventType } from '@zonofi/seller-rtk-store';

export interface SelectedTabData {
  id: number | string;
  title: string;
  isSelected: boolean;
  eventType?: TrackEventType;
}

interface SelectionTabsProps {
  selectionTabs: SelectedTabData[];
  onSelectedTabPress: (item: SelectedTabData) => void;
  tabStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const SelectionTabs: React.FC<SelectionTabsProps> = ({
  selectionTabs,
  onSelectedTabPress,
  tabStyle,
  textStyle,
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
          <TouchableEvent
            key={item.id}
            activeOpacity={0.7}
            eventType={item.eventType}
            onPress={() => onSelectedTabPress(item)}
            style={[
              globalStyles.pH24,
              globalStyles.pV8,
              item.isSelected && globalStyles.m3,
              item.isSelected && globalStyles.borderRd6,
              {
                backgroundColor: item.isSelected
                  ? colors['lightTheme'].black
                  : undefined,
                flexShrink: 1,
              },
              tabStyle,
            ]}
            disabled={item.isSelected}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                {
                  color: item.isSelected
                    ? colors['lightTheme'].white
                    : colors['lightTheme'].ironGray,
                },
                textStyle,
              ]}
            >
              {item.title}
            </Text>
          </TouchableEvent>
        ))}
      </View>
    </View>
  );
};
