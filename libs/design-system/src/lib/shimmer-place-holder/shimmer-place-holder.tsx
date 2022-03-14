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

export const Shimmer_PlaceHolder: React.FC<ShimmerPlaceHolderProps> = ({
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
    shimmerColors={shimmerColors}
    shimmerStyle={shimmerStyle}
    contentStyle={contentStyle}
    >
      {children}
    </ShimmerPlaceholder>
  );
};

const styles = StyleSheet.create({

  cardStyle: {
    marginHorizontal: wp('2%'),
    marginVertical: hp('2%'),
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 10,
    shadowColor: '#0000003B',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
});

export default Shimmer_PlaceHolder;