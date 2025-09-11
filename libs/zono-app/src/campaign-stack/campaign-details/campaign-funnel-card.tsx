import React from 'react';
import { View, ViewStyle } from 'react-native';
import { SVGS } from '../../assets';
import { Text } from '../../common';
import { FunnelMetrics } from '../../types';
import { getMetricValue } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import LinearGradient from 'react-native-linear-gradient';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { Strings } from '../../locales';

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
  isLoading = false,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const renderShimmerPlaceholder = (
    height: number,
    width: number,
    shimmerStyle: ViewStyle
  ) => (
    <ShimmerView
      height={height}
      width={width}
      visible={false}
      shimmerStyle={shimmerStyle}
    />
  );

  const getFunnelIcon = (type: string) => {
    switch (type) {
      case Strings.SENT:
        return <SVGS.SmallTick />;
      case `${Strings.IMPRESSION}s`:
        return <SVGS.Impression />;
      case Strings.ENGAGED:
        return <SVGS.Engaged />;
      case Strings.ORDERED:
        return <SVGS.Ordered />;
      default:
        return null;
    }
  };

  return (
    <View
      style={[
        globalStyles.mT16,
        globalStyles.pV20,
        globalStyles.pH16,
        globalStyles.borderRd12,
        globalStyles.shadowEffect,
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
        <ShimmerView
          visible={!isLoading}
          height={ACTUAL_HEIGHT * 0.034}
          width={ACTUAL_WIDTH * 0.15}
          style={[globalStyles.borderRd6, globalStyles.mT2]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold24,
              { color: colors['lightTheme'].black },
            ]}
          >
            {`${getMetricValue(campaignFunnelData?.customerCount)}`}
          </Text>
        </ShimmerView>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].dimGray },
          ]}
        >
          {Strings.TARGETED_CUSTOMERS}
        </Text>
      </View>

      {isLoading
        ? Array(4)
            .fill(null)
            .map((_, index) =>
              renderShimmerPlaceholder(
                ACTUAL_HEIGHT * 0.018,
                ACTUAL_WIDTH * 0.85,
                {
                  ...globalStyles.mB6,
                  ...globalStyles.borderRd6,
                }
              )
            )
        : campaignFunnelData?.funnelMetrics.map((item, index) => {
            let itemWidth = ACTUAL_WIDTH * 0.4;
            let itemBackgroundColor = colors['lightTheme'].lightPurple;

            if (item.number >= maxNumber * 0.75) {
              itemWidth = ACTUAL_WIDTH * 0.4;
              itemBackgroundColor = colors['lightTheme'].lightPurple;
            } else if (item.number >= maxNumber * 0.5) {
              itemWidth = ACTUAL_WIDTH * 0.3;
              itemBackgroundColor = colors['lightTheme'].lavenderPurple;
            } else if (item.number >= maxNumber * 0.25) {
              itemWidth = ACTUAL_WIDTH * 0.2;
              itemBackgroundColor = colors['lightTheme'].paleOrchid;
            } else {
              itemWidth = ACTUAL_WIDTH * 0.1;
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
                  {getFunnelIcon(item?.name)}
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
                >{`${getMetricValue(item?.number)} Cust`}</Text>
              </View>
            );
          })}
    </View>
  );
};
