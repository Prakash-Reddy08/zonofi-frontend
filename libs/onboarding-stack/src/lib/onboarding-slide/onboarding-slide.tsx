import {
  Button,
  ButtonVariants,
  colors,
  GradientText,
  SVGS,
  SwiperComponent,
} from '@zonofi/design-system';
import { useFocusEffect } from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { OnboardingSlideView } from '../onboarding-slide-view/onboarding-slide-view';

/* eslint-disable-next-line */
export interface OnboardingSlide {
  headerText: string;
  bodyText: string;
  svgComponent: JSX.Element;
  buttonComponent?: JSX.Element;
}
const renderSlides = (slides: OnboardingSlide[],navigateToLoginScreen:()=>void) => {
  const array: JSX.Element[] = [];
  if (slides.length > 0) {
    slides.map((slide: OnboardingSlide, index: number) =>
      array.push(
        <View key={index}>
          <OnboardingSlideView
            headerText={slide.headerText}
            bodyText={slide.bodyText}
            svgComponent={slide.svgComponent}
            buttonComponent={slide.buttonComponent}
          />
        </View>
      )
    );
  }
  return array;
};
type Props = {
  slides: OnboardingSlide[];
  navigateToLoginScreen:()=>void;
};

export const OnboardingSwiper = ({ slides , navigateToLoginScreen}: Props) => {
  return (
    <SwiperComponent
      horizontal={true}
      loop={false}
      index={0}
      showsButtons={false}
      autoplay={false}
    >
      {renderSlides(slides)}
    </SwiperComponent>
  );
};
