import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text, colors, globalStyles } from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { DivisionDaum } from '@zonofi/seller-rtk-store';

interface DivisionItemViewProps {
  item: DivisionDaum;
  isEdit?: boolean;
  isSelected?: boolean;
  onPress: (item: DivisionDaum) => void;
}

export const DivisionItemView: React.FC<DivisionItemViewProps> = ({
  item,
  isEdit = false,
  isSelected = false,
  onPress,
}) => {
  return (
    <TouchableOpacity
      key={item?.name}
      activeOpacity={0.7}
      style={globalStyles.m4}
      onPress={() => onPress(item)}
      disabled={!isEdit}
    >
      <View
        style={[
          globalStyles.pH8,
          globalStyles.pV6,
          globalStyles.borderRd6,
          globalStyles.flexRowAlCenter,
          {
            backgroundColor: isSelected
              ? colors['lightTheme'].cerulean
              : colors['lightTheme'].background,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium13,
            {
              color: isSelected
                ? colors['lightTheme'].brandiesBlue
                : colors['lightTheme'].secondaryTextBlack,
            },
          ]}
        >
          {item?.name}
        </Text>
        {isEdit && (
          <View style={globalStyles.mL5}>
            <Icon
              type="feather"
              name={isSelected ? 'x-circle' : 'plus-circle'}
              color={
                isSelected
                  ? colors['lightTheme'].brandiesBlue
                  : colors['lightTheme'].secondaryTextBlack
              }
              size={14}
            />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
