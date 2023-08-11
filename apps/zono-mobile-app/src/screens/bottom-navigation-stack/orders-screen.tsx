import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { View } from 'react-native';
import {
  ACTUAL_WIDTH,
  LatestOrderCard,
  ScrollCarousel,
  SearchBar,
  SectionSlider,
  Strings,
  TrackPOCard,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import Icon from 'react-native-easy-icon';
import { FlatList } from 'react-native';

const SLIDER_MARGIN = 60;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
const BUTTON_WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;

export const OrdersScreen: React.FC<
  BottomNavigationStackNavProps<'OrdersScreen'>
> = ({ navigation }) => {
  const x = useSharedValue(0);
  const sliderRef = React.useRef(null);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });
  };
  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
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
          style={{
            marginHorizontal: SLIDER_MARGIN,
          }}
        >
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
          <SearchBar placeholder={Strings.SEARCH_ORDER_NO} />
          <Icon
            name="sliders"
            type="font-awesome"
            size={28}
            color={colors['lightTheme'].secondary}
            style={[globalStyles.mH12]}
          />
        </View>
      </View>

      <ScrollCarousel
        ref={sliderRef}
        onScroll={(index) => {
          if (index === 0) {
            x.value = withSpring(0);
          } else {
            x.value = withSpring(BUTTON_WIDTH / 2);
          }
        }}
      >
        <View style={{ width: ACTUAL_WIDTH }}>
          <FlatList
            data={[1, 2, 3]}
            style={[globalStyles.mH12]}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <LatestOrderCard
                onPress={() => {
                  //@ts-ignore
                  navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                    screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
                  });
                }}
                isLatest={false}
              />
            )}
          />
        </View>

        <View style={{ width: ACTUAL_WIDTH }}>
          <FlatList
            data={[1, 2, 3]}
            style={[globalStyles.mH12]}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TrackPOCard
                onPress={() => {
                  //@ts-ignore
                  navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                    screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
                  });
                }}
              />
            )}
          />
        </View>
      </ScrollCarousel>
    </SafeAreaView>
  );
};
