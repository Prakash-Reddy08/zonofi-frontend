import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  SharedValue,
  SlideInLeft,
  SlideOutRight,
} from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { SectionSlider } from '../bottom-navigation-stack';
import { Strings } from '../constants';

interface OrdersScreenHeaderProps {
  x: SharedValue<number>;
  onNextClick: (index: number) => void;
  onPressSearchBar: () => void;
  onSliderPress?: () => void;
}
const ICON_SIZE_1 = 28;
const SLIDER_MARGIN = 60;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
export const OrdersScreenHeader: React.FC<OrdersScreenHeaderProps> = ({
  x,
  onNextClick,
  onPressSearchBar,
  onSliderPress,
}) => {
  return (
    <Animated.View
      entering={SlideInLeft.springify().duration(300)}
      exiting={SlideOutRight.springify().duration(300)}
    >
      <View style={[globalStyles.alignSelfCenter]}>
        <SectionSlider
          sharedValue={x}
          sideEffects={onNextClick}
          height={SLIDER_HEIGHT}
          safeMargins={SAFE_MARGINS}
          firstSectionText={Strings.ORDERS}
          secondSectionText={Strings.TRACK_PO}
          slideTextColor={colors['lightTheme'].textTertiary}
          sliderTextColor={colors['lightTheme'].crayolaBlue}
        />
      </View>

      <View style={[globalStyles.flexRowAlCenter, globalStyles.pV12]}>
        <TouchableOpacity
          style={[
            globalStyles.flex1,
            globalStyles.flexRowAlCenter,
            globalStyles.pV12,
            globalStyles.mL12,
            globalStyles.borderRd8,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
          onPress={onPressSearchBar}
        >
          <Icon
            type="evilicon"
            name="search"
            size={25}
            style={[globalStyles.mH12]}
          />
          <Text
            style={[
              globalStyles.poppinMedium14,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {Strings.SEARCH_ORDER_NO}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onSliderPress}>
          <Icon
            name="sliders"
            type="font-awesome"
            size={ICON_SIZE_1}
            color={colors['lightTheme'].secondary}
            style={[globalStyles.mH12]}
          />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  back: {
    position: 'absolute',
    left: 7,
    top: 12,
  },
});
