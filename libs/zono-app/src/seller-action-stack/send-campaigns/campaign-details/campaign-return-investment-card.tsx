import React from 'react';
import { View } from 'react-native';
import { SVGS } from '../../../assets';
import { Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { formatToIndianCurrency, getMetricValue } from '../../../helpers';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../../constants';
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

  const ReturnOrInvestData = [
    {
      icon: <SVGS.ZoapsCoin />,
      value: getMetricValue(ROIData?.campaignBudget),
      label: Strings.CAMPAIGN_BUDGET,
    },
    {
      value: `${Strings.RUPEE_SIGN}${formatToIndianCurrency(
        getMetricValue(ROIData?.totalReturn)
      )}`,
      label: Strings.TOTAL_RETURN,
    },
  ];

  return (
    <View
      style={[
        globalStyles.pV20,
        globalStyles.pH16,
        globalStyles.borderRd12,
        globalStyles.mT12,
        { backgroundColor: colors['lightTheme'].white, elevation: 2 },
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
                key={index}
                height={ACTUAL_HEIGHT * 0.05}
                width={ACTUAL_WIDTH * 0.25}
                visible={false}
                shimmerStyle={[globalStyles.flexRow, globalStyles.borderRd6]}
              />
            ))
        ) : (
          <>
            {ReturnOrInvestData?.map(({ icon, value, label }, index) => (
              <View key={index}>
                {icon && (
                  <View style={[globalStyles.flexRowAlCenter]}>
                    {icon}
                    <Text
                      style={[
                        globalStyles.ttHovesDemiBold24,
                        globalStyles.mL4,
                        { color: colors['lightTheme'].black },
                      ]}
                    >
                      {value}
                    </Text>
                  </View>
                )}
                {!icon && (
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold24,
                      { color: colors['lightTheme'].black },
                    ]}
                  >
                    {value}
                  </Text>
                )}
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                >
                  {label}
                </Text>
              </View>
            ))}
          </>
        )}
      </View>
    </View>
  );
};
