import React, { useMemo } from 'react';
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
  isLoading?: boolean;
}

const funnelColors: Record<string, string> = {
  [Strings.SENT]: colors['lightTheme'].brandiesBlue,
  [`${Strings.IMPRESSION}s`]: colors['lightTheme'].dodgerBlue,
  [Strings.ENGAGED]: colors['lightTheme'].lightPurple,
  [Strings.ORDERED]: colors['lightTheme'].checkGreen,
};

const widthLevels = [
  ACTUAL_WIDTH * 0.5,
  ACTUAL_WIDTH * 0.3667,
  ACTUAL_WIDTH * 0.2333,
  ACTUAL_WIDTH * 0.1,
];

export const CampaignFunnelCard: React.FC<CampaignFunnelCardProps> = ({
  campaignFunnelData,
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

  const getFunnelIcon = useMemo(
    () => (type: string) => {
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
    },
    []
  );

  // Prepare mapping: number → width
  const valueToWidth = useMemo(() => {
    if (!campaignFunnelData?.funnelMetrics?.length) return new Map();

    const values = campaignFunnelData.funnelMetrics.map((m) => m.number ?? 0);
    const sortedUnique = [...new Set(values)].sort((a, b) => b - a);

    const map = new Map<number, number>();
    sortedUnique.forEach((val, idx) => {
      map.set(val, widthLevels[idx] ?? widthLevels[widthLevels.length - 1]);
    });

    return map;
  }, [campaignFunnelData]);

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
            const itemWidth = valueToWidth.get(item.number ?? 0);
            const itemBackgroundColor = funnelColors[item.name];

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
