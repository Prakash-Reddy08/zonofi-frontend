import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  SharedValue,
  SlideInLeft,
  SlideOutRight,
} from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { SectionSliderAll } from '../bottom-navigation-stack';
import { Strings } from '../constants';

interface ProductsScreenHeaderProps {
  goBack: () => void;
  x: SharedValue<number>;
  onNextClick: (index: number) => void;
  onPressSearchBar: () => void;
  onPressFilter: () => void;
  selectedTab: number;
  slider: SharedValue<number>;
  refProp: any;
}
const ICON_SIZE = 25;
const ICON_SIZE_1 = 28;
const SAFE_MARGINS = 100;
export const ProductsScreenHeader: React.FC<ProductsScreenHeaderProps> = ({
  x,
  goBack,
  onNextClick,
  onPressSearchBar,
  onPressFilter,
  selectedTab,
  slider,
  refProp,
}) => {
  return (
    <Animated.View
      entering={SlideInLeft.springify().duration(300)}
      exiting={SlideOutRight.springify().duration(300)}
    >
      <View style={[globalStyles.flexRowAlCenterJcCenter]}>
        <TouchableOpacity style={styles.back} onPress={goBack}>
          <Icon
            name="left"
            type="antdesign"
            size={ICON_SIZE}
            color={colors['lightTheme'].secondary}
          />
        </TouchableOpacity>
        <View style={[globalStyles.alignSelfCenter]}>
          <SectionSliderAll
            refProp={refProp}
            sharedValue={x}
            sideEffects={onNextClick}
            height={32}
            safeMargins={SAFE_MARGINS}
            texts={[Strings.PRODUCTS, Strings.SCHEMES, Strings.RECOMMEND]}
            slideTextColor={colors['lightTheme'].grey}
            sliderTextColor={colors['lightTheme'].textTertiary}
            slideBackgroundColor={colors['lightTheme'].secondary}
            sliderBackgroundColor={colors['lightTheme'].crayolaBlue}
            selectedTab={selectedTab}
            containerStyle={[globalStyles.mV12]}
            slider={slider}
          />
        </View>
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
            {selectedTab === 0
              ? Strings.SEARCH_PRODUCTS
              : Strings.SEARCH_SCHEMES}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onPressFilter}>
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
