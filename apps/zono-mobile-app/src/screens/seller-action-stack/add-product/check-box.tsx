import { colors, globalStyles } from '@zonofi/zono-app';
import { View } from 'react-native';
import { TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

interface CheckboxProps {
  isSelected: boolean;
  id: string;
  onPress: (id: string) => void;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  isSelected,
  id,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[globalStyles.flexRow, globalStyles.gap16]}
      onPress={() => onPress(id)}
    >
      <View>
        {isSelected ? (
          <Icon
            name={'checkcircle'}
            type="antdesign"
            color={colors['lightTheme'].brandiesBlue}
            size={20}
          />
        ) : (
          <View
            style={[
              globalStyles.borderWidth2,
              globalStyles.borderRd100,
              {
                backgroundColor: 'transparent',
                width: 20,
                height: 20,
                borderColor: colors['lightTheme'].midGrey,
              },
            ]}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};
