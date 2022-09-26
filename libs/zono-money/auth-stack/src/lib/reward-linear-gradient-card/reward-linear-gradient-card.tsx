import {
  ButtonVariants,
  fontConfig,
  LinearGradientCard,
  Button,
} from '@zonofi/zono-money-design-system';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface RewardLinearGradientCardProps {
  colors: (string | number)[];
  rewardText: string;
  rewardAmount: number;
  buttonText: string;
  buttonOnPress: () => void;
}

export const RewardLinearGradientCard: React.FC<
  RewardLinearGradientCardProps
> = ({ colors, rewardText, rewardAmount, buttonOnPress, buttonText }) => {
  return (
    <View style={{ width: wp('52%'), marginRight: 16 }}>
      <LinearGradientCard colors={colors}>
        <View
          style={{
            flexDirection: 'column',
            paddingHorizontal: 26,
            paddingTop: 34,
          }}
        >
          <Text
            style={[
              styles.cardFontStyle,
              {
                color: 'white',
                paddingBottom: 13,
              },
            ]}
          >
            {rewardText}

            <Text>{rewardAmount}</Text>
          </Text>
          <Button
            text={buttonText.toLocaleUpperCase()}
            variant={ButtonVariants.color_filled_action}
            onPress={() => {
              buttonOnPress;
            }}
            style={{ marginRight: wp('13%'), marginBottom: 31 }}
          />
        </View>
      </LinearGradientCard>
    </View>
  );
};

const styles = StyleSheet.create({
  cardFontStyle: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    fontSize: 18,
  },
});
