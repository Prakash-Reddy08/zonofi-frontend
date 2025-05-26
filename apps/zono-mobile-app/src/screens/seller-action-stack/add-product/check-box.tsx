import { colors, globalStyles } from '@zonofi/zono-app';
import { ColorValue, View } from 'react-native';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

interface CheckboxProps {
  isSelected: boolean;
  id: string;
  onPress: (id: string) => void;
  isDisable?: boolean;
  type?: 'box' | 'circle';
  selectedColor?: ColorValue;
  unselectedBorderColor?: ColorValue;
  unselectedborderWidth?: number;
  unselectedBoxSize?: number;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  isSelected,
  id,
  isDisable = false,
  onPress,
  type = 'circle',
  selectedColor = colors['lightTheme'].brandiesBlue,
  unselectedBorderColor = colors['lightTheme'].midGrey,
  unselectedborderWidth = 2,
  unselectedBoxSize = 20,
}) => {
  return (
    <TouchableOpacity
      style={[globalStyles.flexRow, globalStyles.gap16]}
      disabled={isDisable}
      onPress={() => onPress(id)}
    >
      <View>
        {isSelected ? (
          <Icon
            name={type === 'circle' ? 'checkcircle' : 'checkbox'}
            type={type === 'circle' ? 'antdesign' : 'ionicon'}
            color={
              isDisable ? colors['lightTheme'].grey : (selectedColor as string)
            }
            size={20}
          />
        ) : (
          <View
            style={[
              type === 'circle'
                ? globalStyles.borderRd100
                : globalStyles.borderRd4,
              {
                backgroundColor: colors['lightTheme'].transparent,
                width: unselectedBoxSize,
                height: unselectedBoxSize,
                borderColor: unselectedBorderColor,
                borderWidth: unselectedborderWidth,
              },
            ]}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};
