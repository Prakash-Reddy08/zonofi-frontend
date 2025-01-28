import { ViewStyle } from 'react-native';
import { StyleProp } from 'react-native';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text, TouchableEvent } from '.';
import { ChipItem } from '../types';

interface IconTextChipProps {
  containerStyle?: StyleProp<ViewStyle>;
  item: ChipItem;
  onPress: (item: ChipItem) => void;
}

export const IconTextChip: React.FC<IconTextChipProps> = (props) => {
  const { containerStyle, onPress, item } = props;

  const { id, value, eventType, icon, selected } = item;

  return (
    <TouchableEvent
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p7,
        id === '' ? globalStyles.pH18 : globalStyles.pH12,
        {
          borderColor: colors['lightTheme'].textPrimaryGrey,
          backgroundColor: selected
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
              color: selected
                ? colors['lightTheme'].white
                : colors['lightTheme'].darkGrey,
            },
          ]}
        >
          {value}
        </Text>
      </View>
    </TouchableEvent>
  );
};
