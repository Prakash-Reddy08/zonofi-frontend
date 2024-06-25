import { TouchableOpacity, ViewStyle } from 'react-native';
import { StyleProp } from 'react-native';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';

interface IconTextChipProps {
  icon: JSX.Element;
  chipText: string;
  Svg: any;
  chipStyles?: StyleProp<ViewStyle>;
  isSelected?: boolean;
  onChipPress: () => void;
}

export const IconTextChip: React.FC<IconTextChipProps> = (props) => {
  const {
    icon,
    chipText,
    Svg,
    chipStyles,
    isSelected = false,
    onChipPress,
  } = props;

  return (
    <TouchableOpacity
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p8,
        chipText === 'All' ? globalStyles.pH18 : globalStyles.pH16,
        {
          borderColor: colors['lightTheme'].textPrimaryGrey,
          backgroundColor: isSelected
            ? colors['lightTheme'].black
            : 'transparent',
        },
        globalStyles.borderWidth1,
        globalStyles.borderRd20,
        chipStyles,
      ]}
      onPress={onChipPress}
    >
      <View>
        {icon && icon}
        {Svg && Svg}
      </View>

      <View style={[chipText !== 'All' && globalStyles.mL4]}>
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
          {chipText}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
