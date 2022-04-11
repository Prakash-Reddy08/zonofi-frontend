import React ,{ Component }from 'react';
import { View } from 'react-native';
import { OnboardingSlideView } from '@zonofi/onboarding-stack';
//@ts-ignore
import Swiper from 'react-native-swiper/src';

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
      horizontal={true}
      loop={false}
      index={0}
      showsButtons={false}
      autoplay={false}
    >
      {renderSlides(slides, navigateToLoginScreen)}
    </Swiper>
  );
};
