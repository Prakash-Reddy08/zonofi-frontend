import React from 'react';
import { AuthStackNavProps } from '../../navigation';
import { StatusBar, View } from 'react-native';
import {
  AsyncStorageKeys,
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

const SLIDER_DATA = [
  {
    image: <SVGS.SliderImage1 />,
    heading: Strings.SEC_ODR_MNGMT,
  },
  {
    image: <SVGS.SliderImage3 />,
    heading: Strings.EXC_SCHMES,
  },
  {
    image: <SVGS.SliderImage2 />,
    heading: Strings.TOP_WTH_INV,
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
        globalStyles.pB10,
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
        style={[globalStyles.mB40]}
        dotStyle={globalStyles.mB40}
        activeDotStyle={globalStyles.mB40}
      >
        {SliderArray}
      </Swiper>
      <View
        style={[
          globalStyles.alignSelfStretch,
          globalStyles.alignItemsCenter,
          globalStyles.mV10,
        ]}
      >
        <GradientButton
          onPress={onPress}
          text={Strings.LOGIN}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
        />
        <PoweredBy containerStyle={[globalStyles.pV10]} />
      </View>
    </View>
  );
};
