import React from 'react';
import { StyleProp, ViewStyle, StyleSheet } from 'react-native';
import { Card } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface ZCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const ZCard: React.FC<ZCardProps> = ({ style, children }) => {
  return (
    <Card style={style} mode="outlined">
      {children}
    </Card>
  );
};

export default ZCard;
