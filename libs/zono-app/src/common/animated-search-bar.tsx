import Animated, { SlideInLeft, SlideOutRight } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { Platform, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SearchBar } from './search-bar';

interface AnimatedSearchBarProps {
  onPress: () => void;
  placeholder: string;
}
const ICON_SIZE = 25;
export const AnimatedSearchBar: React.FC<AnimatedSearchBarProps> = ({
  onPress,
  placeholder,
}) => {
  return (
    <Animated.View
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.mR12,
        globalStyles.mV12,
      ]}
      entering={SlideInLeft.springify().duration(300)}
      exiting={SlideOutRight.springify().duration(300)}
    >
      <TouchableOpacity onPress={onPress} style={[globalStyles.mH4]}>
        <Icon
          name="left"
          type="antdesign"
          size={ICON_SIZE}
          color={colors['lightTheme'].secondary}
        />
      </TouchableOpacity>
      <SearchBar
        placeholder={placeholder}
        containerStyle={Platform.OS === 'ios' ? [globalStyles.p12] : []}
        placeHolderStyle={[globalStyles.poppinMedium10]}
      />
    </Animated.View>
  );
};
