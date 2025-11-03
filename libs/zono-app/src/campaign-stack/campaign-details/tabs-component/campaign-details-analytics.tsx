import React from 'react';
import { ScrollView, View } from 'react-native';
import { Strings } from 'libs/zono-app/src/locales';
import { CampaignFunnelCard } from '../campaign-funnel-card';
import { colors, globalStyles } from 'libs/zono-app/src/styles';
import { Text } from '../../../common';
import { CampaignPublishedCard } from '../campiagn-published-card';
import { CampaignInfoCard } from '../campaign-info-card';
import { CampaignScheduleCard } from '../campaign-schedule-card';
import { useCampaignAnalytics } from '../../campiagn-hooks';

interface CampaignDetailsAnalyticsProps {
  isMediaVisible: boolean;
}

export const CampaignDetailsAnalytics: React.FC<
  CampaignDetailsAnalyticsProps
> = ({ isMediaVisible }) => {
  const {
    funnelData,
    campaignPublishedData,
    campaignInfoData,
    schedulePeriod,
  } = useCampaignAnalytics();

  return (
    <ScrollView
      style={[globalStyles.flex1]}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[globalStyles.p16]}
    >
      {funnelData && <CampaignFunnelCard campaignFunnelData={funnelData} />}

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

        {campaignPublishedData && (
          <CampaignPublishedCard
            mediafile={campaignPublishedData.mediafile}
            campaignData={campaignPublishedData.campaignData}
            template={campaignPublishedData.template}
            isMediaVisible={isMediaVisible}
          />
        )}
      </View>

      {campaignInfoData && <CampaignInfoCard infoData={campaignInfoData} />}

      {schedulePeriod?.startDate && (
        <CampaignScheduleCard
          startDate={schedulePeriod.startDate}
          endDate={schedulePeriod.endDate}
        />
      )}
    </ScrollView>
  );
};
