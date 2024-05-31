import { IconType } from '@rneui/base';
import { TouchableOpacity, ViewStyle } from 'react-native';
import { StyleProp } from 'react-native';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';

interface iconProps {
  iconName: string;
  iconFamily: IconType;
  iconColor: string;
  iconSize: number;
  iconStyles?: StyleProp<ViewStyle>;
}

interface IconTextChipProps {
  icon: iconProps;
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

  const type = (icon.iconFamily = 'antdesign');
  const name = icon.iconName;
  const size = icon.iconSize;
  const color = icon.iconColor;
  const iconStyles = icon.iconStyles;

  return (
    <TouchableOpacity
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p6,
        chipText === 'All' ? globalStyles.pH18 : globalStyles.pH16,
        {
          borderWidth: 1,
          borderColor: 'black',
          backgroundColor: isSelected
            ? colors['lightTheme'].black
            : 'transparent',
        },
        globalStyles.borderRd20,
        chipStyles,
      ]}
      onPress={onChipPress}
    >
      <View>
        {type && name && (
          <Icon
            type={type}
            name={name}
            size={size}
            color={color}
            style={iconStyles}
          />
        )}
        {Svg && <Svg />}
      </View>

      <View style={[chipText !== 'All' && globalStyles.mL4]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            {
              color: isSelected
                ? colors['lightTheme'].white
                : colors['lightTheme'].textPrimaryGrey,
            },
          ]}
        >
          {chipText}
        </Text>
      </View>
    </TouchableOpacity>
  );
};
