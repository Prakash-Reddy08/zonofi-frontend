import { ViewStyle } from 'react-native';
import { StyleProp } from 'react-native';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text, TouchableEvent } from '.';
import { ChipItem, FilterSelectionItemOptions } from '../types';

interface IconTextChipProps {
  containerStyle?: StyleProp<ViewStyle>;
  item: ChipItem;
  isSelected: boolean;
  onPress: (item: ChipItem) => void;
  filterKey?: FilterSelectionItemOptions;
}

export const IconTextChip: React.FC<IconTextChipProps> = (props) => {
  const {
    containerStyle,
    isSelected = false,
    onPress,
    item,
    filterKey,
  } = props;

  const { id, value, eventType, icon } = item;

  return (
    <TouchableEvent
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p7,
        id === '' ? globalStyles.pH18 : globalStyles.pH12,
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
      eventType={eventType}
    >
      {icon}
      <View style={[id !== '' && globalStyles.mL4]}>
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
          {`${filterKey ? `${filterKey + ': ' + value}` : value}`}
        </Text>
      </View>
    </TouchableEvent>
  );
};
