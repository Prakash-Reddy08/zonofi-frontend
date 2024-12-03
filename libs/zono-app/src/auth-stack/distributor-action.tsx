import { TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { Text } from '../common';

interface DistributorActionProps {
  onPress: () => void;
}
export const DistributorAction: React.FC<DistributorActionProps> = ({
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.pH12,
        globalStyles.pV8,
        globalStyles.borderWidth1,
        globalStyles.borderRd50,
        { borderColor: colors['lightTheme'].black },
      ]}
      onPress={() => onPress?.()}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold14,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.BE_SELLER}
      </Text>
    </TouchableOpacity>
  );
};
