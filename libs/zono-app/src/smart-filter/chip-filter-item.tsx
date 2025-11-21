import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ChipItem } from '../types';
import Icon from 'react-native-easy-icon';
import { TouchableEvent, Text } from '../common';

interface ChipFilterItemProps {
  item: ChipItem;
  onPress: (id: ChipItem) => void;
  chipFilterItemStyle?: ViewStyle;
}

export const ChipFilterItem: React.FC<ChipFilterItemProps> = (props) => {
  const { onPress, item, chipFilterItemStyle } = props;

  const { value, eventType, icon, selected, isParent = false } = item;

  return (
    <TouchableEvent
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p7,
        globalStyles.pH12,
        {
          borderColor: colors['lightTheme'].textPrimaryGrey,
          backgroundColor: selected
            ? colors['lightTheme'].black
            : colors['lightTheme'].transparent,
          opacity: isParent && selected ? 0.8 : 1,
        },
        globalStyles.borderWidth1,
        globalStyles.borderRd20,
        globalStyles.gap4,
        chipFilterItemStyle,
        globalStyles.flex1,
      ]}
      onPress={() => onPress(item)}
      eventType={eventType}
    >
      {icon}
      <View style={[globalStyles.flex1]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            globalStyles.textAlignCenter,
            {
              color: selected
                ? colors['lightTheme'].white
                : colors['lightTheme'].darkGrey,
            },
          ]}
        >
          {value}
        </Text>
      </View>
      {isParent &&
        (selected ? (
          <TouchableOpacity onPress={() => onPress(item)}>
            <Icon
              type="entypo"
              name="circle-with-cross"
              size={18}
              color={colors['lightTheme'].white}
            />
          </TouchableOpacity>
        ) : (
          <Icon
            type="material"
            name="keyboard-arrow-right"
            size={14}
            color={colors['lightTheme'].darkGrey}
          />
        ))}
    </TouchableEvent>
  );
};
