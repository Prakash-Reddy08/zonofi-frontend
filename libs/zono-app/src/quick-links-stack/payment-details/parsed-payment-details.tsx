import React from 'react';
import { View } from 'react-native';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import { PaymentFieldKeys, PaymentFieldState } from '../../types';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { Strings } from '../../locales';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface ParsedPaymentDetailsProps {
  isLoading: boolean;
  paymentDetails: PaymentFieldState[];
}

export const ParsedPaymentDetails: React.FC<ParsedPaymentDetailsProps> = ({
  isLoading,
  paymentDetails = [],
}) => {
  const sortedPaymentDetails = [...paymentDetails].sort((a, b) => {
    if (a.label.toLowerCase() === PaymentFieldKeys.NARRATION) return 1;
    if (b.label.toLowerCase() === PaymentFieldKeys.NARRATION) return -1;
    return 0;
  });

  return (
    <View style={[globalStyles.mB24]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.PARSED_PAYMENT_DETAILS}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.mT4,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {Strings.PRE_POPULATED_IMAGE_INFO}
      </Text>

      <View
        style={[
          globalStyles.mT16,
          globalStyles.p16,
          globalStyles.borderRd12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {isLoading
          ? Array(6)
              .fill(0)
              .map((_, index) => (
                <View key={index} style={[index !== 5 && globalStyles.mB18]}>
                  <ShimmerView
                    height={ACTUAL_HEIGHT * 0.018}
                    width={ACTUAL_WIDTH * 0.35}
                    visible={false}
                    shimmerStyle={[globalStyles.borderRd6]}
                  />
                  <ShimmerView
                    height={ACTUAL_HEIGHT * 0.022}
                    width={ACTUAL_WIDTH * 0.55}
                    visible={false}
                    shimmerStyle={[globalStyles.borderRd6, globalStyles.mT6]}
                  />
                </View>
              ))
          : sortedPaymentDetails?.map((item, index) => (
              <View
                key={index}
                style={[
                  sortedPaymentDetails.length - 1 !== index &&
                    globalStyles.mB16,
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                >
                  {item?.label}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mT4,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {item?.value}
                </Text>
              </View>
            ))}
      </View>
    </View>
  );
};
