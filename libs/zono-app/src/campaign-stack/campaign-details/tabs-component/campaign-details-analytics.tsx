import React, { useEffect } from 'react';
import { ScrollView, View } from 'react-native';
import { Strings } from 'libs/zono-app/src/locales';
import { CampaignFunnelCard } from '../campaign-funnel-card';
import { colors, globalStyles } from 'libs/zono-app/src/styles';
import { GradientButton, Text } from '../../../common';
import { CampaignPublishedCard } from '../campiagn-published-card';
import { CampaignInfoCard } from '../campaign-info-card';
import { CampaignScheduleCard } from '../campaign-schedule-card';
import { useCampaignAnalytics } from '../../campiagn-hooks';
import {
  dispatch,
  ErrorVariants,
  getCurrentChannel,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useGetIsUserPermitted,
  usePublishCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

interface CampaignDetailsAnalyticsProps {
  isMediaVisible: boolean;
  campaignId: string;
}

export const CampaignDetailsAnalytics: React.FC<
  CampaignDetailsAnalyticsProps
> = ({ isMediaVisible, campaignId }) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const { isLockedCustomer } = channel || {};

  const navigation = useNavigation();
  const campaignPublishPermitted = useGetIsUserPermitted(['campaign_publish']);

  const {
    funnelData,
    campaignPublishedData,
    campaignInfoData,
    schedulePeriod,
  } = useCampaignAnalytics();

  const [publishCampaignApi, publishCampaignApiResponse] =
    usePublishCampaignMutation();

  const onPublishCampaignPress = () => {
    if (isLockedCustomer) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.CUSTOMER_LOCKED,
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    } else {
      publishCampaignApi({
        workspaceId,
        sellerWorkspaceId: workspaceId,
        body: {
          campaignId,
          ...(campaignPublishedData?.campaignData.publishedDate
            ? {}
            : { sendAll: true }),
        },
      });
    }
  };

  useEffect(() => {
    if (
      publishCampaignApiResponse.isSuccess &&
      publishCampaignApiResponse.data
    ) {
      setTimeout(() => {
        dispatch(
          showToast({
            canDisplay: true,
            message: campaignPublishedData?.campaignData.publishedDate
              ? Strings.CAMPAIGN_REPUBLISHED
              : Strings.CAMPAIGN_SENT,
            responseStatus: 'Success',
            type: ErrorVariants.SUCCESS,
          })
        );
      }, 100);
      navigation.goBack();
    } else if (publishCampaignApiResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: Strings.CAMPAIGN_FAILED,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [publishCampaignApiResponse]);

  return (
    <View style={[globalStyles.flex1]}>
      <ScrollView
        style={[globalStyles.flex1]}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[globalStyles.p16, globalStyles.pB100]}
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

      {campaignPublishPermitted && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posBottom10,
            globalStyles.posLeft16,
            globalStyles.posRight16,
          ]}
        >
          <GradientButton
            onPress={onPublishCampaignPress}
            text={
              campaignPublishedData?.campaignData.publishedDate
                ? Strings.RESEND
                : Strings.PUBLISH_NOW
            }
            gradientColor={Object.values(
              colors['lightTheme'].secondaryGradient
            )}
            isLoading={publishCampaignApiResponse?.isLoading}
          />
        </View>
      )}
    </View>
  );
};
