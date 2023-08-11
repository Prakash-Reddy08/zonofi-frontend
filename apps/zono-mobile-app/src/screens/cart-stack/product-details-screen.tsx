import React from 'react';
import { CartStackNavProps } from '../../navigation';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  ScrollCarousel,
  SectionSlider,
  colors,
  globalStyles,
  ProductDetailsTab,
  ProductOtherDetailsTab,
  Strings,
} from '@zonofi/zono-app';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';

const MARGIN = 12;
const SAFE_MARGINS = MARGIN * 2;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;

export const ProductDetailsScreen: React.FC<
  CartStackNavProps<'ProductDetailsScreen'>
> = ({ navigation }) => {
  const x = useSharedValue(0);
  const [selectedTab, setSelectedTab] = React.useState(0);

  const sliderRef = React.useRef(null);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });

    setSelectedTab(index);
  };
  const sd = useSafeAreaInsets();
  return (
    <SafeAreaView
      style={[
        globalStyles.flexColAlCenterJcCenter,
        {
          backgroundColor: colors['lightTheme'].tertiary,
        },
      ]}
    >
      <View style={[globalStyles.mB15]}>
        <SectionSlider
          sharedValue={x}
          sideEffects={onNextClick}
          height={32}
          safeMargins={SAFE_MARGINS}
          firstSectionText="Details"
          secondSectionText="Other Details"
          slideTextColor={colors['lightTheme'].grey}
          sliderTextColor={colors['lightTheme'].textTertiary}
          slideBackgroundColor={colors['lightTheme'].secondary}
          sliderBackgroundColor={colors['lightTheme'].crayolaBlue}
        />
      </View>
      <ScrollCarousel
        ref={sliderRef}
        onScroll={(index) => {
          if (index === 0) {
            x.value = withSpring(0);
            setSelectedTab(index);
          }

          if (index === 1) {
            x.value = withSpring(WIDTH / 2);
            setSelectedTab(index);
          }
        }}
      >
        <View style={{ width: ACTUAL_WIDTH }}>
          <ProductDetailsTab />
        </View>

        <View style={{ width: ACTUAL_WIDTH }}>
          <ProductOtherDetailsTab />
        </View>
      </ScrollCarousel>

      <View
        style={[
          {
            position: 'absolute',
            bottom: sd.bottom + 24,
            width: '100%',
            backgroundColor: 'white',
          },
          globalStyles.p12,
          globalStyles.topBorderR8,
        ]}
      >
        <TouchableOpacity
          style={[
            globalStyles.borderRd8,
            { backgroundColor: colors['lightTheme'].crayolaBlue },
          ]}
        >
          <Text
            style={[
              globalStyles.poppinBold16,
              globalStyles.pV12,
              { alignSelf: 'center', color: colors['lightTheme'].textTertiary },
            ]}
          >
            {Strings.ADD_TO_CART}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  back: {
    position: 'absolute',
    left: 7,
    top: 12,
  },
});
