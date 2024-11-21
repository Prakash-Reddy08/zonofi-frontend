import React from 'react';
import { View, Text } from 'react-native';
import {
  globalStyles,
  colors,
  ACTUAL_WIDTH,
  ACTUAL_HEIGHT,
  Strings,
} from '@zonofi/zono-app';
import { FunnelMetrics } from '@zonofi/seller-rtk-store';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

interface CampaignFunnelCardProps {
  campaignFunnelData: {
    customerCount: number;
    funnelMetrics: FunnelMetrics[];
  };
  maxNumber: number;
  isLoading?: boolean;
}

export const CampaignFunnelCard: React.FC<CampaignFunnelCardProps> = ({
  campaignFunnelData,
  maxNumber,
  isLoading,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <View
      style={[
        globalStyles.pV20,
        globalStyles.pH16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold14,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.CAMPAIGN_FUNNEL}
      </Text>

      <View style={[globalStyles.mV16]}>
        {isLoading ? (
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.034}
            width={ACTUAL_WIDTH * 0.15}
            visible={false}
            shimmerStyle={[globalStyles.borderRd8]}
          />
        ) : (
          <>
            <Text
              style={[
                globalStyles.ttHovesDemiBold24,
                { color: colors['lightTheme'].black },
              ]}
            >
              {`${
                (campaignFunnelData?.customerCount ?? 0) > 9
                  ? campaignFunnelData?.customerCount
                  : `0${campaignFunnelData?.customerCount}`
              }`}
            </Text>
          </>
        )}
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].dimGray },
          ]}
        >
          {Strings.TARGETED_CUSTOMERS}
        </Text>
      </View>

      {isLoading ? (
        <>
          {[0, 1, 2, 4].map((item, index) => {
            return (
              <ShimmerView
                height={ACTUAL_HEIGHT * 0.018}
                width={ACTUAL_WIDTH * 0.85}
                visible={false}
                shimmerStyle={[globalStyles.mB6, globalStyles.borderRd8]}
              />
            );
          })}
        </>
      ) : (
        <>
          {campaignFunnelData?.funnelMetrics.map((item, index) => {
            let itemWidth = ACTUAL_WIDTH * 0.5;
            let itemBackgroundColor = colors['lightTheme'].lightPurple;

            if (item.number < maxNumber && item.number >= maxNumber * 0.75) {
              itemWidth = ACTUAL_WIDTH * 0.38;
              itemBackgroundColor = colors['lightTheme'].lavenderPurple;
            } else if (item.number < maxNumber * 0.75) {
              itemWidth = ACTUAL_WIDTH * 0.28;
              itemBackgroundColor = colors['lightTheme'].paleOrchid;
            } else if (item.number < maxNumber * 0.75) {
              itemWidth = ACTUAL_WIDTH * 0.18;
              itemBackgroundColor = colors['lightTheme'].purpleOpacity50;
            }

            return (
              <View
                key={index}
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  !item?.islast && globalStyles.mB6,
                ]}
              >
                <View
                  style={[
                    globalStyles.flexRowAlCenter,
                    { width: ACTUAL_WIDTH * 0.175 },
                  ]}
                >
                  {item?.icon}
                  <Text
                    style={[
                      globalStyles.ttHovesRegular12,
                      globalStyles.mL4,
                      { color: colors['lightTheme'].dimGray },
                    ]}
                  >
                    {item?.name}
                  </Text>
                </View>

                {item?.number > 0 && (
                  <View
                    style={{
                      width: itemWidth,
                      height: ACTUAL_HEIGHT * 0.0135,
                      backgroundColor: itemBackgroundColor,
                    }}
                  />
                )}

                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                >{`${item?.number} Cust`}</Text>
              </View>
            );
          })}
        </>
      )}
    </View>
  );
};
