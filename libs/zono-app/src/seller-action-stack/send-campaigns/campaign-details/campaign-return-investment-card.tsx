import React from 'react';
import { View, Text } from 'react-native';
import {
  SVGS,
  Strings,
  colors,
  globalStyles,
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  formatToIndianCurrency,
} from '@zonofi/zono-app';
import LinearGradient from 'react-native-linear-gradient';
import { ReturnOnInvestmentsDetails } from '@zonofi/seller-rtk-store';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface CampaignReturnOnInvestProps {
  ROIData: ReturnOnInvestmentsDetails;
  isLoading?: boolean;
}

export const CampaignReturnOnInvest: React.FC<CampaignReturnOnInvestProps> = ({
  ROIData,
  isLoading,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <View
      style={[
        globalStyles.pV20,
        globalStyles.pH16,
        globalStyles.borderRd12,
        globalStyles.mT12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold14,
          globalStyles.mB14,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.RETURN_ON_INVEST}
      </Text>

      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          { marginRight: isLoading ? 70 : 90 },
        ]}
      >
        {isLoading ? (
          Array(2)
            .fill(null)
            .map((_, index) => (
              <ShimmerView
                height={ACTUAL_HEIGHT * 0.05}
                width={ACTUAL_WIDTH * 0.25}
                visible={false}
                shimmerStyle={[globalStyles.flexRow, globalStyles.borderRd6]}
              />
            ))
        ) : (
          <>
            <View>
              <View style={[globalStyles.flexRowAlCenter]}>
                <SVGS.ZoapsCoin />
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold24,
                    globalStyles.mL4,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {ROIData?.campaignBudget ?? 0}
                </Text>
              </View>

              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {Strings.CAMPAIGN_BUDGET}
              </Text>
            </View>

            <View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold24,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {`${Strings.RUPEE_SIGN}${
                  formatToIndianCurrency(ROIData?.totalReturn) ?? 0
                }`}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].dimGray },
                ]}
              >
                {Strings.TOTAL_RETURN}
              </Text>
            </View>
          </>
        )}
      </View>
    </View>
  );
};
