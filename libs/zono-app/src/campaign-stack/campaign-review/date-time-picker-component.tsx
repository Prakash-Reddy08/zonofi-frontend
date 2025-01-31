import { TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import { isEmpty } from 'lodash';

interface DateTimePickerCompProps {
  label: string;
  value: string | undefined;
  icon: JSX.Element;
  onPress: () => void;
  width: number;
}
export const DateTimePickerComp: React.FC<DateTimePickerCompProps> = ({
  label,
  value,
  icon,
  onPress,
  width,
}) => (
  <TouchableOpacity
    activeOpacity={0.7}
    style={[
      globalStyles.pL12,
      globalStyles.pV14,
      globalStyles.borderRd8,
      globalStyles.borderWidth1,
      globalStyles.flexRowAlCenter,
      {
        width,
        borderColor: colors['lightTheme'].textSecondary,
      },
    ]}
    onPress={onPress}
  >
    {icon}
    <Text
      style={[
        globalStyles.pL12,
        globalStyles.ttHovesMedium16,
        { color: colors['lightTheme'].black },
      ]}
    >
      {isEmpty(value) ? label : value}
    </Text>
  </TouchableOpacity>
);
