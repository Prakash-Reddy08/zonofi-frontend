import React from 'react';
import { QuickLinksStackNavProps } from '../../navigation';
import { Dimensions, Text, TouchableOpacity, View } from 'react-native';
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
import { FlatList, ScrollView } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { ThreeVerticalSectionsCard } from 'libs/zono-app/src/bottom-navigation-stack/three-vertical-sections-card';
// import { ScrollView } from 'react-native-gesture-handler';

const SAFE_MARGINS = 120;
const ACTUAL_WIDTH = Dimensions.get('screen').width;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;

export const ProductsScreen: React.FC<
  QuickLinksStackNavProps<'ProductsScreen'>
> = () => {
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
            renderItem={({ item }) => (
              <ThreeVerticalSectionsCard
                firstSection={
                  <View style={[globalStyles.flexColumn]}>
                    <View
                      style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}
                    >
                      <Text
                        style={[
                          globalStyles.poppinMedium10,
                          { color: colors['lightTheme'].grey },
                        ]}
                      >
                        TMNQPKJNCKSN
                      </Text>
                    </View>
                    <Text
                      style={[
                        globalStyles.poppinSemiBold16,
                        { color: colors['lightTheme'].crayolaBlue },
                      ]}
                    >
                      Johnson baby shampoo 100ml
                    </Text>
                  </View>
                }
                secondSection={
                  <View
                    style={[
                      globalStyles.flexRowAlCenterJcSpaceAr,
                      globalStyles.mT10,
                    ]}
                  >
                    <View style={[globalStyles.flexRowAlCenter]}>
                      <SVGS.Stock />
                      <Text
                        style={[
                          globalStyles.poppinMedium12,
                          globalStyles.mH4,
                          { color: colors['lightTheme'].grey },
                        ]}
                      >
                        C.Stock:
                      </Text>
                      <Text
                        style={[
                          globalStyles.poppinMedium12,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        492
                      </Text>
                    </View>
                    <Icon name="dot-single" type="entypo" color="black" />
                    <View style={[globalStyles.flexRowAlCenter]}>
                      <SVGS.Pack />
                      <Text
                        style={[
                          globalStyles.poppinMedium12,
                          globalStyles.mH4,
                          { color: colors['lightTheme'].grey },
                        ]}
                      >
                        Pack Size:
                      </Text>
                      <Text
                        style={[
                          globalStyles.poppinMedium12,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        10
                      </Text>
                    </View>
                    <Icon name="dot-single" type="entypo" color="black" />
                    <View style={[globalStyles.flexRowAlCenter]}>
                      <Icon
                        name="percent"
                        type="feather"
                        color={colors['lightTheme'].grey}
                      />
                      <Text
                        style={[
                          globalStyles.poppinMedium12,
                          globalStyles.mH4,
                          { color: colors['lightTheme'].grey },
                        ]}
                      >
                        Margin:
                      </Text>
                      <Text
                        style={[
                          globalStyles.poppinMedium12,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        ₹20
                        <Text style={{ fontSize: 8 }}>(5%)</Text>
                      </Text>
                    </View>
                  </View>
                }
                thirdSection={
                  <View
                    style={[
                      globalStyles.flexRowAlCenterJcSpaceBetn,
                      globalStyles.mT12,
                    ]}
                  >
                    <View style={[globalStyles.flexRowAlCenter]}>
                      <Text
                        style={[
                          globalStyles.poppinMedium10,
                          { color: colors['lightTheme'].grey },
                        ]}
                      >
                        PTS
                      </Text>
                      <Text
                        style={[
                          globalStyles.poppinSemiBold16,
                          globalStyles.mL4,
                          { color: colors['lightTheme'].textPrimary },
                        ]}
                      >
                        ₹283
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={[
                        globalStyles.pH12,
                        globalStyles.pV6,
                        globalStyles.borderRd4,
                        { backgroundColor: colors['lightTheme'].crayolaBlue },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.poppinSemiBold14,
                          { color: colors['lightTheme'].textTertiary },
                        ]}
                      >
                        Add to Cart
                      </Text>
                    </TouchableOpacity>
                  </View>
                }
              />
            )}
          />
        </View>

        <View style={{ width: ACTUAL_WIDTH }}>
          <Text>HELLO JI</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
