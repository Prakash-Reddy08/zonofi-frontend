import { ViewStyle } from 'react-native';
import { StyleProp } from 'react-native';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text, TouchableEvent } from '.';
import { ChipItem } from '../types';
import { ListFilterKeys } from '@zonofi/seller-rtk-store';

interface IconTextChipProps {
  containerStyle?: StyleProp<ViewStyle>;
  item: ChipItem;
  isSelected: boolean;
  onPress: (item: ChipItem) => void;
  filterKey?: ListFilterKeys;
}

export const IconTextChip: React.FC<IconTextChipProps> = (props) => {
  const {
    containerStyle,
    isSelected = false,
    onPress,
    item,
    filterKey,
  } = props;

  return (
    <TouchableEvent
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p7,
        item.value === 'All' ? globalStyles.pH18 : globalStyles.pH12,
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
      eventType={item.eventType}
    >
      {item?.icon && item.icon}
      <View style={[item.value !== 'All' && globalStyles.mL4]}>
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
          {`${filterKey ? `${filterKey + ': ' + item.value}` : item.value}`}
        </Text>
      </View>
    </TouchableEvent>
  );
};
