import { TouchableOpacity, ViewStyle } from 'react-native';
import { StyleProp } from 'react-native';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from '.';
import { ChipItem } from '../types';

interface IconTextChipProps {
  containerStyle?: StyleProp<ViewStyle>;
  item: ChipItem;
  isSelected: boolean;
  onPress: (item: ChipItem) => void;
}

export const IconTextChip: React.FC<IconTextChipProps> = (props) => {
  const { containerStyle, isSelected = false, onPress, item } = props;

  return (
    <TouchableOpacity
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p8,
        item.title === 'All' ? globalStyles.pH18 : globalStyles.pH12,
        {
          borderColor: colors['lightTheme'].textPrimaryGrey,
          backgroundColor: isSelected
            ? colors['lightTheme'].black
            : 'transparent',
        },
        globalStyles.borderWidth1,
        globalStyles.borderRd20,
        containerStyle,
      ]}
      onPress={() => onPress(item)}
    >
      {item?.icon && item.icon}
      <View style={[item.title !== 'All' && globalStyles.mL4]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            {
              color: isSelected
                ? colors['lightTheme'].white
                : colors['lightTheme'].darkGrey,
            },
          ]}
        >
          {item.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
