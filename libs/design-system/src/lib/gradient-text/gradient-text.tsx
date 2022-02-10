import React from 'react';
import { StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// import MaskedView from '@react-native-masked-view/masked-view';
import _ from 'lodash';
import { colors as designColors } from '@zonofi/design-system';

/* eslint-disable-next-line */
export interface GradientTextProps {
  colors: (string | number)[];
  size: number;
  start?:
    | {
        x: number;
        y: number;
      }
    | undefined;
  end?:
    | {
        x: number;
        y: number;
      }
    | undefined;
  children: React.ReactNode;
  textStyle?: StyleProp<TextStyle>;
}

export const GradientText: React.FC<GradientTextProps> = ({
  colors,
  size,
  children,
  start,
  end,
  textStyle
}) => {
  return (
    // <MaskedView
    //   maskElement={
    //     <Text
    //       style={[{
    //         fontSize: size,
    //         color: designColors.zonoWhite.color,
    //       },textStyle]}
    //     >
    //       {children}
    //     </Text>
    //   }
    // >
      <LinearGradient
        colors={colors}
        start={!_.isUndefined(start) ? start : { x: 0, y: 0 }}
        end={!_.isUndefined(end) ? end : { x: 1, y: 1 }}
        style={{alignItems: 'center'}}
      >
        <Text
          style={[{
            fontSize: size,
            opacity: 0,
           
          },textStyle]}
        >
          {children}
        </Text>
      </LinearGradient>
    // </MaskedView>
  );
};

export default GradientText;