import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors as designColors } from '../colors/colors';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface LinearGradientCardProps {
  colors?: (string | number)[];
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
  cardStyle?: StyleProp<ViewStyle>;
}

export const LinearGradientCard: React.FC<LinearGradientCardProps> = ({
  colors = Object.values(designColors.backgroundLinearGradient),
  children,
  cardStyle,
  start,
  end,
}) => {
  return (
    <LinearGradient
      colors={colors}
      start={!_.isUndefined(start) ? start : { x: 0.25, y: 0 }}
      end={!_.isUndefined(end) ? end : { x: 1, y: 1 }}
      style={[
        {
          // borderRadius: 16,
          shadowColor: designColors.zonoBlack.color,
          shadowOffset: { width: 0, height: 4 },
          shadowRadius: 28,
        },
        cardStyle,
      ]}
    >
      {children}
    </LinearGradient>
  );
};
