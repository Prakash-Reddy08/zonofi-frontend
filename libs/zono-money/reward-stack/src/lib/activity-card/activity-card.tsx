import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  LinearGradientCard,
} from '@zonofi/zono-money-design-system';
import React from 'react';
import { View, Text, Image } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface ActivityCardProps {
  cardColors: (string | number)[];
  text: string;
  image: React.ReactChild;
}

export const ActivityCard: React.FC<ActivityCardProps> = ({
  cardColors,
  text,
  image,
}) => {
  return (
    <LinearGradientCard
      colors={cardColors}
      start={{ x: 1, y: 1 }}
      end={{ x: 0.25, y: 0 }}
      cardStyle={{
        paddingVertical: hp(4),
        paddingHorizontal: wp(2),
        marginVertical: hp(2),
      }}
    >
      <View style={{ width: wp(50), flexDirection: 'row' }}>
        <View style={{ alignItems: 'flex-start', paddingHorizontal: wp(6) }}>
          <Text
            style={{
              color: colors.zonoWhite.color,
              fontSize: 18,
              fontFamily: fontConfig.default.circularStdBold.fontFamily,
              fontWeight: fontConfig.default.circularStdBold.fontWeight,
              lineHeight: 23,
            }}
          >
            {text}
          </Text>
          <Button
            variant={ButtonVariants.color_filled_action}
            text={'Pay Now'}
            onPress={() => void {}}
            fontSize={10}
            style={{
              paddingHorizontal: wp(6),
              paddingVertical: hp(2),
              marginTop: hp(2),
            }}
          />
        </View>
        <View style={{ alignItems: 'center' }}>{image}</View>
      </View>
    </LinearGradientCard>
  );
};

export default ActivityCard;
