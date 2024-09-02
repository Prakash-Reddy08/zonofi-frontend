import { useFocusEffect } from '@react-navigation/native';
import {
  getWorkspaceId,
  useAppSelector,
  useZoaiReportMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Strings } from '../constants';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Text } from '../common';
import LinearGradient from 'react-native-linear-gradient';

interface ZoAiInsightsCardProps {
  isRefetch: boolean;
}

export const ZoAiInsightsCard: React.FC<ZoAiInsightsCardProps> = ({
  isRefetch,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchZoAiReport, zoAiReportResponse] = useZoaiReportMutation();
  const getData = () => {
    fetchZoAiReport({
      dueDate: new Date()?.toISOString(),
      sellerWorkspaceId: workspaceId,
    });
  };

  useFocusEffect(
    React.useCallback(() => {
      getData();
    }, [])
  );

  React.useEffect(() => {
    if (isRefetch) {
      getData();
    }
  }, [isRefetch]);

  const insights = React.useMemo(
    () => [
      [
        {
          text: Strings.TOTAL_ORDERS,
          val: zoAiReportResponse?.data?.totalOrders || '0',
        },
        {
          text: Strings.NEED_ORDERS_APPROVAL,
          val: zoAiReportResponse?.data?.ordersPendingApproval || '0',
        },
      ],
      [
        {
          text: Strings.ORDERS_INVOICED,
          val: zoAiReportResponse?.data?.ordersToBeInvoiced || '0',
        },
        {
          text: Strings.OVERDUE_INVOICES,
          val: zoAiReportResponse?.data?.dueInvoices || '0',
        },
      ],
    ],
    [zoAiReportResponse]
  );
  <View></View>;
  return (
    <LinearGradient
      colors={['#4600AA', '#27B5CA', '#27B8CB']}
      angle={106}
      useAngle={true}
      style={[
        globalStyles.pH20,
        globalStyles.pV24,
        globalStyles.borderRd12,
        globalStyles.gap24,
        globalStyles.mH16,
        {
          backgroundColor: colors['lightTheme'].royalPurple,
        },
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
        {insights.map((insightItems, key) => (
          <View style={globalStyles.flexRowAlStartJcSpaceBetn}>
            {insightItems.map((item, key) => (
              <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].white,
                    },
                  ]}
                >
                  {item.text}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold24,
                    {
                      color: colors['lightTheme'].white,
                    },
                  ]}
                >
                  {item.val}
                </Text>
              </View>
              // <HeaderWithSub
              //   header={item.text}
              //   containerStyle={globalStyles.flex1}
              //   headerFontStyle={[
              //     globalStyles.flex1,
              //     globalStyles.ttHovesMedium12,
              //     globalStyles.textAlignLeft,
              //   ]}
              //   sub={item.val?.toString()}
              //   subFontStyle={[globalStyles.ttHovesDemiBold24]}
              //   headerColor={colors['lightTheme'].white}
              //   subColor={colors['lightTheme'].white}
              // />
            ))}
          </View>
        ))}
      </View>
    </LinearGradient>
  );
};
