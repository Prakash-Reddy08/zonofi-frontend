import React from 'react';
import { AuthStackNavProps } from '../../navigation';
import { View, StyleSheet } from 'react-native';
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
    details: Strings.SEC_ODR_MNGMT_DETAIL,
  },
  {
    image: <SVGS.SliderImage2 />,
    heading: Strings.ODR_PLACEMENT,
    details: Strings.ODR_PLACEMENT_DETAIL,
  },
  {
    image: <SVGS.SliderImage3 />,
    heading: Strings.EXC_SCHMES,
    details: Strings.EXC_SCHMES_DETAILS,
  },
  {
    image: <SVGS.SliderImage4 />,
    heading: Strings.TOP_WTH_INV,
    details: Strings.TOP_WTH_INV_DETAILS,
  },
];

const SliderArray = SLIDER_DATA.map(({ image, heading, details }) => (
  <OnboardingSlide image={image} heading={heading} details={details} />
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
        dot={<View style={styles.dot} />}
        horizontal={true}
        loop={false}
        index={0}
        showsButtons={false}
        autoplay={false}
        activeDotColor="#183FCD"
      >
        {SliderArray}
      </Swiper>
      <View
        style={[globalStyles.alignSelfStretch, globalStyles.alignItemsCenter]}
      >
        <GradientButton
          onPress={onPress}
          text="Login"
          gradientColors={['#183FCD', '#1439BB', '#1231A6']}
        />
        <PoweredBy />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  dot: {
    backgroundColor: '#9E9E9E',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
});
