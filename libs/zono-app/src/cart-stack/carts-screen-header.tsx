import { Text, TouchableOpacity } from 'react-native';
import Animated, { SlideInLeft, SlideOutRight } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';

interface CartsScreenHeaderProps {
  onPressSearch: () => void;
}
const ICON_SIZE = 30;
export const CartsScreenHeader: React.FC<CartsScreenHeaderProps> = ({
  onPressSearch,
}) => {
  return (
    <Animated.View
      entering={SlideInLeft.springify().duration(300)}
      exiting={SlideOutRight.springify().duration(300)}
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pV12,
        globalStyles.pH16,
      ]}
    >
      <Text
        style={[
          globalStyles.poppinSemiBold18,
          { color: colors['lightTheme'].textTertiary },
        ]}
      >
        {Strings.CART}
      </Text>

      <TouchableOpacity onPress={onPressSearch}>
        <Icon
          type="evilicon"
          name="search"
          size={ICON_SIZE}
          style={[globalStyles.mH12]}
          color={colors['lightTheme'].secondary}
        />
      </TouchableOpacity>
    </Animated.View>
  );
};
