import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Text, colors, globalStyles } from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';

interface DivisionItem {
  id: number;
  name: string;
  isSelected?: boolean;
  assignedToCustomer?: boolean;
}

interface DivisionItemViewProps {
  item: DivisionItem;
  isEdit?: boolean;
  isSelected?: boolean;
  onPress: (item: DivisionItem) => void;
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
              ? colors['lightTheme'].background
              : colors['lightTheme'].cerulean,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium13,
            {
              color: isSelected
                ? colors['lightTheme'].secondaryTextBlack
                : colors['lightTheme'].brandiesBlue,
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
                  ? colors['lightTheme'].secondaryTextBlack
                  : colors['lightTheme'].brandiesBlue
              }
              size={14}
            />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};
