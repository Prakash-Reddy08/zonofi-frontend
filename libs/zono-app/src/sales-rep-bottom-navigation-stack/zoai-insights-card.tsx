import { useFocusEffect } from '@react-navigation/native';
import {
  getWorkspaceId,
  useAppSelector,
  useZoaiReportMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { Text } from '../common';
import LinearGradient from 'react-native-linear-gradient';
import ContentLoader, { Rect } from 'react-content-loader/native';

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

  if (zoAiReportResponse.isLoading) {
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
  return (
    <View
      style={[
        globalStyles.mH16,
        globalStyles.borderRd12,
        {
          backgroundColor: colors['lightTheme'].brightGray,
          overflow: 'hidden',
        },
      ]}
    >
      <ContentLoader
        speed={0.6}
        width="100%"
        height={150}
        viewBox={`0 0 ${ACTUAL_WIDTH} 200`}
        backgroundColor={colors['lightTheme'].lightGray}
        foregroundColor={colors['lightTheme'].white}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <>
            <Rect x="0" y="30" rx="5" ry="5" width="150" height="15" />
            <Rect x="0" y="55" rx="5" ry="5" width="150" height="25" />
            <Rect x="0" y="120" rx="5" ry="5" width="150" height="15" />
            <Rect x="0" y="145" rx="5" ry="5" width="150" height="25" />
          </>

          <>
            <Rect x="240" y="30" rx="5" ry="5" width="150" height="15" />
            <Rect x="240" y="55" rx="5" ry="5" width="150" height="25" />
            <Rect x="240" y="120" rx="5" ry="5" width="150" height="15" />
            <Rect x="240" y="145" rx="5" ry="5" width="150" height="25" />
          </>
        </View>
      </ContentLoader>
    </View>
  );
};
