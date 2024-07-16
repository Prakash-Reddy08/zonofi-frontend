import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';

export const PaymentRequestView: React.FC = () => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.p16]}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          {
            color: colors['lightTheme'].secondaryBlack,
          },
        ]}
      >
        {Strings.PAYMENT_DETAILS}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.pV12,
          {
            color: colors['lightTheme'].darkGrey,
          },
        ]}
      >
        {Strings.PAYMENT_DETAILS_SUB_TEXT}
      </Text>

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      ></View>
    </ScrollView>
  );
};
