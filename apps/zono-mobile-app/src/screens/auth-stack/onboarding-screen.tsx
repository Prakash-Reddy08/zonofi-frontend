import React from 'react';
import { AuthStackNavProps } from '../../navigation';
import { View } from 'react-native';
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

const IMAGE_HEIGHT = ACTUAL_HEIGHT * 0.5;
const IMAGE_WIDTH = ACTUAL_WIDTH * 0.7;
const SLIDER_DATA = [
  {
    image: <SVGS.SliderImage1 height={IMAGE_HEIGHT} width={IMAGE_WIDTH} />,
    heading: Strings.SEC_ODR_MNGMT,
    details: Strings.SEC_ODR_MNGMT_DETAIL,
  },
  {
    image: <SVGS.SliderImage2 height={IMAGE_HEIGHT} width={IMAGE_WIDTH} />,
    heading: Strings.ODR_PLACEMENT,
    details: Strings.ODR_PLACEMENT_DETAIL,
  },
  {
    image: <SVGS.SliderImage3 height={IMAGE_HEIGHT} width={IMAGE_WIDTH} />,
    heading: Strings.EXC_SCHMES,
    details: Strings.EXC_SCHMES_DETAILS,
  },
  {
    image: <SVGS.SliderImage4 height={IMAGE_WIDTH} width={IMAGE_WIDTH} />,
    heading: Strings.TOP_WTH_INV,
    details: Strings.TOP_WTH_INV_DETAILS,
  },
];

const SliderArray = SLIDER_DATA.map(({ image, heading, details }, index) => (
  <OnboardingSlide
    image={image}
    heading={heading}
    details={details}
    key={index}
  />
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
      <Swiper
        horizontal={true}
        loop={false}
        index={0}
        showsButtons={false}
        autoplay={false}
        activeDotColor={colors['lightTheme'].persianBlue}
        dotColor={colors['lightTheme'].spanishGray}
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
