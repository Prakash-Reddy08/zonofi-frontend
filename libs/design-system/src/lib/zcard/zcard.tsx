import React, { Children } from 'react';
import { View, Text, Button, StyleProp, ViewStyle } from 'react-native';
import { Card } from 'react-native-paper';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ZCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const ZCard: React.FC<ZCardProps> = ({ style, children }) => {
  return (
    <Card
      style={[
        {
          marginHorizontal: wp('2%'),
          marginVertical: hp('2%'),
          paddingVertical: hp('3%'),
          paddingHorizontal: wp('3%'),
          borderRadius: 10,
          shadowColor: '#0000003B',
          shadowOffset: { width: 0, height: 4 },
          shadowRadius: 8,
        },
        style,
      ]}
    >
      {children}
    </Card>
  );
};

export default ZCard;
