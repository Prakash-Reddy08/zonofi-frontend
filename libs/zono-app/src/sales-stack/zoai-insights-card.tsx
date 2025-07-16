import React from 'react';
import { View } from 'react-native';
import { ZoAiReportResponse } from '@zonofi/seller-rtk-store';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Text } from '../common';
import LinearGradient from 'react-native-linear-gradient';

interface ZoAiInsightsCardProps {
  zoAiInsightsData: ZoAiReportResponse;
}

export const ZoAiInsightsCard: React.FC<ZoAiInsightsCardProps> = ({
  zoAiInsightsData,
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

  return (
    <View>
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
        <View>
          {insights.map((insightItems, insightKey) => (
            <View
              key={insightKey}
              style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}
            >
              {insightItems.map((item, key) => (
                <HeaderWithSub
                  key={key}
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
            left: 35,
            top: -14,
            borderWidth: 0.4,
            zIndex: 999,
          },
        ]}
      >
        <SVGS.ZoAIBlue />
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.lineHeight18,
            { color: colors['lightTheme'].royalPurple },
          ]}
        >
          {Strings.INSIGHTS}
        </Text>
      </View>
    </View>
  );
};
