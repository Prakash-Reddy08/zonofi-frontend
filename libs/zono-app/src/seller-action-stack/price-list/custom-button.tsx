import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles, Text } from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';

interface CustomButtonProps {
  countText: string;
  titleText: string;
  onButtonPress: () => void;
}

export const CustomButton: React.FC<CustomButtonProps> = (props) => {
  const { countText, titleText, onButtonPress } = props;
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        globalStyles.mH16,
        globalStyles.pL12,
        globalStyles.pR16,
        globalStyles.borderRd12,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pV16,
        { backgroundColor: colors['lightTheme'].black },
      ]}
      onPress={onButtonPress}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].white },
        ]}
      >
        {countText}
      </Text>
      <View style={[globalStyles.flexRowAlCenter]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            globalStyles.mR6,
            { color: colors['lightTheme'].white },
          ]}
        >
          {titleText}
        </Text>
        <Icon
          type={'feather'}
          name={'chevron-right'}
          size={24}
          color={colors['lightTheme'].white}
        />
      </View>
    </TouchableOpacity>
  );
};
