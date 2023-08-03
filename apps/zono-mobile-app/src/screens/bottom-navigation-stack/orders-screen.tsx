import React from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { Dimensions, Text, View } from 'react-native';
import {
  LatestOrderCard,
  SVGS,
  SectionSlider,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { TextInput } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { FlatList } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
const SAFE_MARGINS = 120;
const WIDTH = Dimensions.get('screen').width - SAFE_MARGINS;
export const OrdersScreen: React.FC<
  BottomNavigationStackNavProps<'OrdersScreen'>
> = () => {
  const x = useSharedValue(0);
  const sliderRef = React.useRef(null);
  const onNextClick = async (index: number) => {
    setTimeout(() => {
      //@ts-ignore
      sliderRef?.current.scrollTo({
        index: index,
        animated: true,
      });
    }, 20);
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
          style={{
            marginHorizontal: 60,
          }}
        >
          <SectionSlider
            sharedValue={x}
            sideEffects={onNextClick}
            height={32}
            safeMargins={120}
            firstSectionText="Orders"
            secondSectionText="Track PO"
            slideTextColor={colors['lightTheme'].textTertiary}
            sliderTextColor={colors['lightTheme'].crayolaBlue}
          />
        </View>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.pV12]}>
          <TextInput
            placeholder="Search by Order number"
            style={[
              { backgroundColor: colors['lightTheme'].secondary },
              globalStyles.flex1,
              globalStyles.borderRd8,
              globalStyles.mV5,
              globalStyles.mL12,
              globalStyles.poppinMedium14,
            ]}
            underlineColor="transparent"
            activeUnderlineColor="transparent"
            left={<TextInput.Icon name="magnify" color="#808285" />}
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

      <Carousel
        data={[1, 2]}
        ref={sliderRef}
        vertical={false}
        width={Dimensions.get('screen').width}
        loop={false}
        pagingEnabled
        panGestureHandlerProps={{
          activeOffsetX: [-10, 10],
        }}
        onScrollEnd={(index) => {
          if (index === 0) {
            x.value = withSpring(0);
          } else {
            x.value = withSpring(WIDTH / 2);
          }
        }}
        renderItem={({ item }) => {
          if (item === 1) {
            return (
              <FlatList
                data={[1, 2, 3]}
                style={[globalStyles.mH12]}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => <LatestOrderCard isLatest={false} />}
              />
            );
          } else {
            return (
              <View>
                <Text>HELLO JI</Text>
              </View>
            );
          }
        }}
      />
    </SafeAreaView>
  );
};
