import React from 'react';
import {
  StyleProp,
  ViewStyle,
  StyleSheet,
  ViewProps,
  TextStyle,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import PropTypes from 'prop-types';
import Swiper from 'react-native-swiper';

/* eslint-disable-next-line */
export interface SwiperComponentProps {
  horizontal: boolean;
  loop: boolean;
  index: number;
  showsButtons: boolean;
  autoplay: boolean;
  children: JSX.Element[];
  style?: StyleProp<TextStyle>;
  nextButton?: JSX.Element;
}

export const SwiperComponent: React.FC<SwiperComponentProps> = ({
  horizontal,
  loop,
  index,
  showsButtons,
  autoplay,
  children,
  style,
  nextButton,
}) => {
  return (
    <Swiper
      horizontal={horizontal}
      loop={loop}
      index={index}
      showsButtons={showsButtons}
      autoplay={autoplay}
      style={style}
      nextButton={nextButton}
    >
      {children}
    </Swiper>
  );
};

export default SwiperComponent;
