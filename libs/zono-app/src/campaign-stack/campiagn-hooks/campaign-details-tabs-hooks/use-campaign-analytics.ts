import { useEffect, useState } from 'react';
import {
  getCampaignDetailsData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../../locales';
import moment from 'moment';
import { CampaignAnalyticsState } from '../../../types';
import { camelCase, startCase } from 'lodash';

export const useCampaignAnalytics = () => {
  const campaignData = useAppSelector(getCampaignDetailsData);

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
      audienceType: startCase(camelCase(campaignData?.audienceType || '-')),
      assignTo: '-',
      publishedDate: campaignData?.publishedDate
        ? moment(campaignData.publishedDate).format('Do MMM, YYYY')
        : '-',
      updatedDate: campaignData?.updatedDate
        ? moment(campaignData.updatedDate).format('Do MMM, YYYY')
        : '-',
    };

    // 🔹 Schedule period
    const schedulePeriod = {
      startDate: campaignData?.startDate
        ? moment
            .utc(campaignData.startDate)
            .local()
            .format('DD MMM YYYY, hh:mm A')
        : '',
      endDate: campaignData?.endDate
        ? moment
            .utc(campaignData.endDate)
            .local()
            .format('DD MMM YYYY, hh:mm A')
        : '',
    };

    setState({
      funnelData,
      campaignPublishedData,
      campaignInfoData,
      schedulePeriod,
    });
  }, [campaignData]);

  return state;
};
