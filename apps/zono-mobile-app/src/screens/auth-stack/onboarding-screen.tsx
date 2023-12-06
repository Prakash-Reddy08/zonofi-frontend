import React from 'react';
import { AuthStackNavProps } from '../../navigation';
import { StatusBar, View } from 'react-native';
import {
  AsyncStorageKeys,
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  GradientButton,
  OnboardingSlide,
  PoweredBy,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  storeDataInAsyncStorage,
} from '@zonofi/zono-app';
import Swiper from 'react-native-swiper';

const IMAGE_HEIGHT = ACTUAL_HEIGHT * 0.4;
const IMAGE_WIDTH = ACTUAL_WIDTH * 0.7;
const SLIDER_DATA = [
  {
    image: <SVGS.SliderImage1 height={IMAGE_HEIGHT} width={IMAGE_WIDTH} />,
    heading: Strings.SEC_ODR_MNGMT,
  },
  {
    image: <SVGS.SliderImage3 height={IMAGE_HEIGHT} width={IMAGE_WIDTH} />,
    heading: Strings.EXC_SCHMES,
  },
  {
    image: <SVGS.SliderImage5 height={IMAGE_HEIGHT} width={IMAGE_WIDTH} />,
    heading: Strings.ODR_PLACEMENT,
  },
];

const SliderArray = SLIDER_DATA.map(({ image, heading }, index) => (
  <OnboardingSlide image={image} heading={heading} key={index} />
));

export const OnboardingScreen: React.FC<
  AuthStackNavProps<'OnboardingScreen'>
> = ({ navigation }) => {
  const onPress = async () => {
    await storeDataInAsyncStorage('true', AsyncStorageKeys.HIDEINTROSCREENS);
    navigation.navigate(ZONOAPPROUTES.LOGIN_SCREEN);
  };
  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].white },
        globalStyles.pH30,
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcSpaceBetn,
      ]}
    >
      <StatusBar
        backgroundColor={colors['lightTheme'].white}
        barStyle="dark-content"
      />
      <Swiper
        horizontal={true}
        loop={false}
        index={0}
        showsButtons={false}
        autoplay={false}
        activeDotColor={colors['lightTheme'].persianBlue}
        dotColor={colors['lightTheme'].spanishGray}
        dotStyle={globalStyles.mB160}
        activeDotStyle={globalStyles.mB160}
      >
        {SliderArray}
      </Swiper>
      <View
        style={[globalStyles.alignSelfStretch, globalStyles.alignItemsCenter]}
      >
        <GradientButton onPress={onPress} text={Strings.LOGIN} />
        <PoweredBy />
      </View>
    </View>
  );
};
