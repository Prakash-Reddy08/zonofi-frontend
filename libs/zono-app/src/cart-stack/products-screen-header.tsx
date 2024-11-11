import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SharedValue } from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { SectionSliderAll } from '../bottom-navigation-stack';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { Text } from '../common';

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
    <View>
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
            globalStyles.pT12,
            globalStyles.pB10,
            globalStyles.mL12,
            globalStyles.borderRd8,
            { backgroundColor: colors['lightTheme'].secondary },
          ]}
          onPress={onPressSearchBar}
        >
          <View style={[globalStyles.mH12, globalStyles.mB2]}>
            <SVGS.SearchIcon />
          </View>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              globalStyles.textAlignVerticalBottom,
              {
                color: colors['lightTheme'].grey,
              },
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
    </View>
  );
};

const styles = StyleSheet.create({
  back: {
    position: 'absolute',
    left: 7,
    top: 12,
  },
});
