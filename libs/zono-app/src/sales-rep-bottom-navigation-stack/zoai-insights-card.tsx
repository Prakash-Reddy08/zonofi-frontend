import { useFocusEffect } from '@react-navigation/native';
import {
  getWorkspaceId,
  useAppSelector,
  useZoaiReportMutation,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Strings } from '../constants';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { HeaderWithSub } from '../bottom-navigation-stack';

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
      {
        text: Strings.TOTAL_ORDERS,
        val: zoAiReportResponse?.data?.totalOrders || '0',
      },
      {
        text: Strings.NEED_ORDERS_APPROVAL,
        val: zoAiReportResponse?.data?.ordersPendingApproval || '0',
      },
      {
        text: Strings.ORDERS_INVOICED,
        val: zoAiReportResponse?.data?.ordersToBeInvoiced || '0',
      },
      {
        text: Strings.OVERDUE_INVOICES,
        val: zoAiReportResponse?.data?.dueInvoices || '0',
      },
    ],
    [zoAiReportResponse]
  );

  return (
    <View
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
      <View style={[globalStyles.flexRow, globalStyles.gap2]}>
        <SVGS.ZoAiTransparent />
        <Text
          style={[
            globalStyles.ttHovesRegular12,
            globalStyles.lineHeight18,
            {
              color: colors['lightTheme'].white,
            },
          ]}
        >
          {Strings.INSIGHTS}
        </Text>
      </View>
      <View style={globalStyles.flexRowAlStartJcSpaceBetn}>
        {insights.map((item) => (
          <HeaderWithSub
            header={item.text}
            headerFontStyle={[
              globalStyles.flex1,
              globalStyles.ttHovesMedium12,
              globalStyles.textAlignLeft,
            ]}
            sub={item.val?.toString()}
            subFontStyle={[
              globalStyles.ttHovesDemiBold24,
              globalStyles.textUnderline,
            ]}
            headerColor={colors['lightTheme'].white60Opacity}
            subColor={colors['lightTheme'].white}
          />
        ))}
      </View>
    </View>
  );
};
