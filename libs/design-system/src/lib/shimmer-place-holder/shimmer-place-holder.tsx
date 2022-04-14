import React from 'react';
import { StyleProp, ViewStyle, StyleSheet, ViewProps } from 'react-native';
// import ShimmerPlaceHolder from 'react-native-shimmer-placeholder' 
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder'
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import LinearGradient from 'react-native-linear-gradient';
/* eslint-disable-next-line */
export interface ShimmerPlaceHolderProps {
  visible?:boolean,
  stopAutoRun?:boolean,
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
  duration?: number;
  width?:number;
  shimmerStyle?:StyleProp<ViewStyle>;
  contentStyle?:StyleProp<ViewStyle>;
  shimmerColors?:string[];
  childrenContainerProps?:ViewProps;
}

export const ShimmerPlaceHolder: React.FC<ShimmerPlaceHolderProps> = ({
     visible,
     stopAutoRun,
     style,
     children,
     duration,
     width,
     shimmerStyle,
     shimmerColors,
     contentStyle
     }) => {
  const ShimmerPlaceholder = createShimmerPlaceholder(LinearGradient)
  return (
    <ShimmerPlaceholder 
    style={style}
    visible={visible}
    duration={duration}
    shimmerColors={[
      colors.containerColor.color,
      colors.cardBackgrounds.darkgrey70opacity,
      colors.cardBackgrounds.grey40Opacity
    ]}
    shimmerStyle={shimmerStyle}
    contentStyle={contentStyle}
    >
      {children}
    </ShimmerPlaceholder>
  );
};


export default ShimmerPlaceHolder;