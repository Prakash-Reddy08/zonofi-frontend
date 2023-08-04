import React from 'react';
import { QuickLinksStackNavProps } from '../../navigation';
import { Dimensions, TextInput, TouchableOpacity, View } from 'react-native';
import {
  LatestOrderCard,
  ProductsInfoCard,
  SVGS,
  SchemesInfoCard,
  SearchBar,
  SectionSlider,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
// import { TextInput } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { FlatList, ScrollView } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { ThreeVerticalSectionsCard } from 'libs/zono-app/src/bottom-navigation-stack/three-vertical-sections-card';
// import { ScrollView } from 'react-native-gesture-handler';

const SAFE_MARGINS = 120;
const ACTUAL_WIDTH = Dimensions.get('screen').width;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;

export const ProductsScreen: React.FC<
  QuickLinksStackNavProps<'ProductsScreen'>
> = ({ navigation }) => {
  const x = useSharedValue(0);
  const sliderRef = React.useRef(null);
  const onNextClick = (index: number) => {
    sliderRef?.current.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });
  };
  return (
    <SafeAreaView
      style={[
        {
          backgroundColor: colors['lightTheme'].tertiary,
          flex: 1,
        },
      ]}
    >
      <View
        style={[
          { backgroundColor: colors['lightTheme'].midnightBlue },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        <View
          style={[
            {
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            },
          ]}
        >
          <TouchableOpacity
            style={{
              position: 'absolute',
              left: 7,
              top: 12,
            }}
            onPress={() => {
              navigation.canGoBack() && navigation.goBack();
            }}
          >
            <Icon
              name="left"
              type="antdesign"
              size={25}
              color={colors['lightTheme'].secondary}
            />
          </TouchableOpacity>
          <View>
            <SectionSlider
              sharedValue={x}
              sideEffects={onNextClick}
              height={32}
              safeMargins={SAFE_MARGINS}
              firstSectionText="Products"
              secondSectionText="Schemes"
              slideTextColor={colors['lightTheme'].textTertiary}
              sliderTextColor={colors['lightTheme'].crayolaBlue}
            />
          </View>
        </View>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.pV12]}>
          <SearchBar
            placeholder={x.value === 0 ? 'Search Schemes' : 'Search Products'}
          />
          <Icon
            name="sliders"
            type="font-awesome"
            size={28}
            color={colors['lightTheme'].secondary}
            style={[globalStyles.mH12]}
          />
        </View>
      </View>

      <ScrollView
        horizontal
        snapToInterval={ACTUAL_WIDTH}
        disableIntervalMomentum
        decelerationRate={0}
        bounces
        showsHorizontalScrollIndicator={false}
        onScroll={(event) => {
          const index = event.nativeEvent.contentOffset.x / ACTUAL_WIDTH;

          if (index === 0) {
            x.value = withSpring(0);
          }

          if (index === 1) {
            x.value = withSpring(WIDTH / 2);
          }
        }}
        ref={sliderRef}
      >
        <View style={{ width: ACTUAL_WIDTH }}>
          <FlatList
            data={[1, 2, 3]}
            style={[globalStyles.mH12]}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => <ProductsInfoCard item={item} />}
          />
        </View>

        <View style={{ width: ACTUAL_WIDTH }}>
          <FlatList
            data={[1, 2, 3]}
            style={[globalStyles.mH12]}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => <SchemesInfoCard item={item} />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
