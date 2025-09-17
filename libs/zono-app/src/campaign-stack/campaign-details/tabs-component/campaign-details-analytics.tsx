import React, { useMemo } from 'react';
import {
  getCampaignDetailsData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Strings } from 'libs/zono-app/src/locales';
import { ScrollView } from 'react-native';
import { CampaignFunnelCard } from '../campaign-funnel-card';
import { globalStyles } from 'libs/zono-app/src/styles';

interface CampaignDetailsAnalyticsProps {}

export const CampaignDetailsAnalytics: React.FC<
  CampaignDetailsAnalyticsProps
> = () => {
  const campaignData = useAppSelector(getCampaignDetailsData);
  console.log('CampaignDetailsAnalytics data:', campaignData);

  const funnelData = useMemo(() => {
    if (!campaignData?.campaignFunnel) return null;

    const { campaignFunnel } = campaignData;

    const steps = [
      { key: 'MESSAGE_SENT', label: Strings.SENT },
      { key: 'MESSAGE_SEEN', label: `${Strings.IMPRESSION}s` },
      { key: 'engaged', label: Strings.ENGAGED },
      { key: 'orderedCount', label: Strings.ORDERED, isLast: true },
    ] as const;

    return {
      customerCount: campaignData.customerCount ?? 0,
      funnelMetrics: steps.map((step) => ({
        name: step.label,
        number: campaignFunnel?.[step.key]?.number ?? 0,
      })),
    };
  }, [campaignData]);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.flex1, globalStyles.p16]}
    >
      {funnelData && <CampaignFunnelCard campaignFunnelData={funnelData} />}
    </ScrollView>
  );
};
