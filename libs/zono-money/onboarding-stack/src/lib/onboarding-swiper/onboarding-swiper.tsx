import React from 'react';
import { View, StyleSheet } from 'react-native';
import { OnboardingSlideView } from '@zonofi/zono-money-onboarding-stack';
//@ts-ignore
import Swiper from 'react-native-swiper/src';
import { colors } from '@zonofi/zono-money-design-system';

/* eslint-disable-next-line */
export interface OnboardingSlide {
  headerText: string;
  bodyText: string;
  svgComponent: JSX.Element;
  showButton: boolean;
}
const renderSlides = (
  slides: OnboardingSlide[],
  navigateToLoginScreen: () => void
) => {
  const array: JSX.Element[] = [];
  if (slides.length > 0) {
    slides.map((slide: OnboardingSlide, index: number) =>
      array.push(
        <View key={index}>
          <OnboardingSlideView
            headerText={slide.headerText}
            bodyText={slide.bodyText}
            svgComponent={slide.svgComponent}
            showButton={slide.showButton}
            navigateToLoginScreen={navigateToLoginScreen}
          />
        </View>
      )
    );
  }
  return array;
};
type Props = {
  slides: OnboardingSlide[];
  navigateToLoginScreen: () => void;
};

export const OnboardingSwiper = ({ slides, navigateToLoginScreen }: Props) => {
  return (
    <Swiper
      dot={<View style={styles.dot} />}
      horizontal={true}
      loop={false}
      index={0}
      showsButtons={false}
      autoplay={false}
      activeDotColor="#FFFFFF"
    >
      {renderSlides(slides, navigateToLoginScreen)}
    </Swiper>
  );
};

const styles = StyleSheet.create({
  dot: {
    backgroundColor: colors.zonoWhite.opacity50,
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 3,
    marginRight: 3,
    marginTop: 3,
    marginBottom: 3,
  },
});
