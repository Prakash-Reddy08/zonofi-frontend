import React, { useEffect, useState } from 'react';
import {
  getCampaignDetailsData,
  TemplateComponent,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Strings } from 'libs/zono-app/src/locales';
import { ScrollView, View } from 'react-native';
import { CampaignFunnelCard } from '../campaign-funnel-card';
import { colors, globalStyles } from 'libs/zono-app/src/styles';
import { Text } from '../../../common';
import { CampaignPublishedCard } from '../campiagn-published-card';
import { MediaFile } from '../../../types';
import moment from 'moment';
import { CampaignInfoCard } from '../campaign-info-card';
import { CampaignScheduleCard } from '../campaign-schedule-card';

interface CampaignDetailsAnalyticsProps {}

interface CampaignAnalyticsState {
  funnelData: {
    customerCount: number;
    funnelMetrics: { name: string; number: number }[];
  } | null;
  campaignPublishedData: {
    mediafile: MediaFile;
    campaignData: {
      campaignName: string;
      publishedDate: string;
      productCount: number;
      customerCount: number;
    };
    template: TemplateComponent[];
  } | null;
  campaignInfoData: {
    audienceType: string;
    assignTo: string;
    publishedDate: string;
    updatedDate: string;
  } | null;
  schedulePeriod: {
    startDate: string;
    endDate: string;
  } | null;
}

export const CampaignDetailsAnalytics: React.FC<
  CampaignDetailsAnalyticsProps
> = () => {
  const campaignData = useAppSelector(getCampaignDetailsData);
  console.log('CampaignDetailsAnalytics data:', campaignData);

  const [state, setState] = useState<CampaignAnalyticsState>({
    funnelData: null,
    campaignPublishedData: null,
    campaignInfoData: null,
    schedulePeriod: null,
  });

  useEffect(() => {
    if (!campaignData) {
      setState({
        funnelData: null,
        campaignPublishedData: null,
        campaignInfoData: null,
        schedulePeriod: null,
      });
      return;
    }

    // 🔹 Funnel data
    let funnelData: CampaignAnalyticsState['funnelData'] = null;
    if (campaignData?.campaignFunnel) {
      const { campaignFunnel } = campaignData;
      const steps = [
        { key: 'MESSAGE_SENT', label: Strings.SENT },
        { key: 'MESSAGE_SEEN', label: `${Strings.IMPRESSION}s` },
        { key: 'engaged', label: Strings.ENGAGED },
        { key: 'orderedCount', label: Strings.ORDERED, isLast: true },
      ] as const;

      funnelData = {
        customerCount: campaignData.customerCount ?? 0,
        funnelMetrics: steps.map((step) => ({
          name: step.label,
          number: campaignFunnel?.[step.key]?.number ?? 0,
        })),
      };
    }

    // 🔹 Publish card data
    const campaignPublishedData: CampaignAnalyticsState['campaignPublishedData'] =
      {
        mediafile: {
          path: campaignData?.source,
          type: 'image/jpeg',
        },
        campaignData: {
          campaignName: campaignData?.campaignName ?? '-',
          publishedDate: campaignData?.publishedDate ?? '',
          productCount: campaignData?.productCount ?? 0,
          customerCount: campaignData?.customerCount ?? 0,
        },
        template: campaignData?.template?.components,
      };

    // 🔹 Campaign info data
    const campaignInfoData: CampaignAnalyticsState['campaignInfoData'] = {
      audienceType: campaignData?.audienceType || '-',
      assignTo: '-',
      publishedDate:
        moment(campaignData?.publishedDate).format('Do MMM, YYYY') || '-',
      updatedDate:
        moment(campaignData?.updatedDate).format('Do MMM, YYYY') || '-',
    };

    const schedulePeriod = {
      startDate: campaignData?.startDate
        ? moment(campaignData.startDate, 'DD-MM-YYYY HH:mm:ss').format(
            'DD MMM YYYY, hh:mm A'
          )
        : '',
      endDate: campaignData?.endDate
        ? moment(campaignData.endDate, 'DD-MM-YYYY HH:mm:ss').format(
            'DD MMM YYYY, hh:mm A'
          )
        : '',
    };

    // Update state
    setState({
      funnelData,
      campaignPublishedData,
      campaignInfoData,
      schedulePeriod,
    });
  }, [campaignData]);

  return (
    <ScrollView
      style={[globalStyles.flex1]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.p16]}
    >
      {state.funnelData && (
        <CampaignFunnelCard campaignFunnelData={state.funnelData} />
      )}

      <View>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mT16,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.PUBLISHED_CAMPAIGN_DESIGNS}
        </Text>

        {state.campaignPublishedData && (
          <CampaignPublishedCard
            mediafile={state.campaignPublishedData.mediafile}
            campaignData={state.campaignPublishedData.campaignData}
            template={state.campaignPublishedData.template}
          />
        )}
      </View>

      {state.campaignInfoData && (
        <CampaignInfoCard infoData={state.campaignInfoData} />
      )}

      {state.schedulePeriod?.startDate && (
        <CampaignScheduleCard
          startDate={state.schedulePeriod.startDate}
          endDate={state.schedulePeriod.endDate}
        />
      )}
    </ScrollView>
  );
};
