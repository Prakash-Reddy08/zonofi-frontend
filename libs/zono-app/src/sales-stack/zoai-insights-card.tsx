import React from 'react';
import { View } from 'react-native';
import { ZoAiReportResponse } from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Text } from '../common';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface ZoAiInsightsCardProps {
  zoAiInsightsData: ZoAiReportResponse;
  isLoading?: boolean;
}

export const ZoAiInsightsCard: React.FC<ZoAiInsightsCardProps> = ({
  zoAiInsightsData,
  isLoading,
}) => {
  const insights = React.useMemo(
    () => [
      [
        {
          text: Strings.TOTAL_ORDERS,
          val: zoAiInsightsData?.totalOrders || '0',
        },
        {
          text: Strings.NEED_ORDERS_APPROVAL,
          val: zoAiInsightsData?.ordersPendingApproval || '0',
        },
      ],
      [
        {
          text: Strings.ORDERS_INVOICED,
          val: zoAiInsightsData?.ordersToBeInvoiced || '0',
        },
        {
          text: Strings.OVERDUE_INVOICES,
          val: zoAiInsightsData?.dueInvoices || '0',
        },
      ],
    ],
    [zoAiInsightsData]
  );

  if (isLoading) {
    return <ZoAiInsightsSkeletonCard />;
  }

  return (
    <LinearGradient
      colors={[
        colors['lightTheme'].royalPurple,
        colors['lightTheme'].tropicBlue,
        colors['lightTheme'].aquaSky,
      ]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 0 }}
      locations={[0, 0.7, 0.8]}
      style={[
        globalStyles.pH20,
        globalStyles.pV24,
        globalStyles.borderRd12,
        globalStyles.gap24,
        globalStyles.mH16,
      ]}
    >
      <View
        style={[
          globalStyles.flexRow,
          globalStyles.gap2,
          globalStyles.pH12,
          globalStyles.pV4,
          globalStyles.posAbsolute,
          globalStyles.borderR45,
          {
            backgroundColor: colors['lightTheme'].white,
            borderTopColor: colors['lightTheme'].royalPurple,
            left: 10,
            top: -14,
            borderTopWidth: 0.4,
            borderWidth: 0.1,
          },
        ]}
      >
        <SVGS.ZoAIBlue />
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.lineHeight18,
            {
              color: colors['lightTheme'].royalPurple,
            },
          ]}
        >
          {Strings.INSIGHTS}
        </Text>
      </View>
      <View>
        {insights.map((insightItems, insightKey) => (
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
            {insightItems.map((item, key) => (
              <HeaderWithSub
                header={item.text}
                containerStyle={[
                  globalStyles.flex1,
                  insightKey === 0 && globalStyles.mB10,
                ]}
                headerFontStyle={[
                  globalStyles.flex1,
                  globalStyles.ttHovesMedium12,
                  globalStyles.textAlignLeft,
                ]}
                sub={item.val?.toString()}
                subFontStyle={[globalStyles.ttHovesDemiBold24]}
                headerColor={colors['lightTheme'].white}
                subColor={colors['lightTheme'].white}
              />
            ))}
          </View>
        ))}
      </View>
    </LinearGradient>
  );
};

const ZoAiInsightsSkeletonCard = () => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const shimmerRows = Array(3).fill(null);

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.mH16,
        globalStyles.borderRd16,
        { backgroundColor: '#DCDCDC' },
      ]}
    >
      {shimmerRows.map((_, index) => (
        <View
          key={index}
          style={[globalStyles.flexRowJcSpaceBetn, globalStyles.mV10]}
        >
          <ShimmerView
            key={index}
            style={[
              globalStyles.height20,
              globalStyles.borderRd10,
              globalStyles.width45per,
            ]}
          />
          <ShimmerView
            style={[
              globalStyles.height20,
              globalStyles.borderRd10,
              globalStyles.width45per,
            ]}
          />
        </View>
      ))}
    </View>
  );
};
