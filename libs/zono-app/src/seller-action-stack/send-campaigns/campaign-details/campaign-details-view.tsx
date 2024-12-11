import { ScrollView, View } from 'react-native';
import { Strings } from '../../../constants';
import { useCreateCampaign } from '../../../hooks';
import { colors, globalStyles } from '../../../styles';
import { GradientButton, Text } from '../../../common';
import { CampaignInfoCard } from './campiagn-info-card';
import { CampaignFunnelCard } from './campaign-funnel-card';
import {
  CTWADetailData,
  CampaignDetailsDataState,
  CampaignFunnelDataState,
  UploadFile,
} from '../../../types';
import { ReturnOnInvestmentsDetails } from '@zonofi/seller-rtk-store';
import { CampaignReturnOnInvest } from './campaign-return-investment-card';
import { CampaignMoreDataCard } from './campaign-more-data-card';
import { getMetricValue } from '../../../helpers';
import moment from 'moment';

interface CampaignDetailsViewProps {
  campaignId: string;
  campaignPublish: boolean;
  campaignDetails: {
    isLoading: boolean;
    data: CampaignDetailsDataState | null;
    funnelData: CampaignFunnelDataState | null;
    ROIData: ReturnOnInvestmentsDetails;
    mediafile: UploadFile | null;
    ctwaData: CTWADetailData | null;
  };
  isAdmin: boolean;
}

export const CampaignDetailsView: React.FC<CampaignDetailsViewProps> = ({
  campaignId,
  campaignPublish,
  campaignDetails,
  isAdmin,
}) => {
  const {
    channel,
    onSendCampaign,
    showLockedCustomerMsg,
    allSendCampaignApiLoading,
  } = useCreateCampaign({
    campaignId: String(campaignId),
    isEdit: false,
  });
  const { isLockedCustomer } = channel || {};
  const {
    customersCount,
    productsCount,
    campaignAdID,
    postId,
    startDate,
    endDate,
  } = campaignDetails.ctwaData || {};
  const CTWAData = [
    {
      id: 0,
      title: 'Target Customers',
      value: getMetricValue(Number(customersCount)),
    },
    {
      id: 1,
      title: 'Products',
      value: getMetricValue(Number(productsCount)),
    },
    {
      id: 2,
      title: 'Campaign Ad ID',
      value: campaignAdID ?? 'N.A.',
    },
    {
      id: 3,
      title: 'Post ID',
      value: postId ?? 'N.A.',
    },
    {
      id: 4,
      title: 'Schedule',
      value:
        startDate && endDate
          ? `${moment(startDate).format('DD MMM YYYY')} to ${moment(
              endDate
            ).format('DD MMM YYYY')}`
          : 'Not Scheduled',
    },
  ];

  return (
    <>
      <ScrollView
        contentContainerStyle={[
          { flexGrow: 1 },
          globalStyles.pH16,
          globalStyles.pB100,
        ]}
        showsVerticalScrollIndicator={false}
      >
        {isAdmin && (
          <>
            <CampaignFunnelCard
              campaignFunnelData={
                campaignDetails.funnelData || {
                  customerCount: 0,
                  funnelMetrics: [],
                }
              }
              maxNumber={Math.max(
                ...(campaignDetails.funnelData?.funnelMetrics.map(
                  (item) => item.number
                ) || [0])
              )}
              isLoading={campaignDetails.isLoading}
            />
            <CampaignReturnOnInvest
              ROIData={campaignDetails.ROIData}
              isLoading={campaignDetails.isLoading}
            />
          </>
        )}

        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mT16,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.PUBLISHED_CAMPAIGN_DETAILS}
        </Text>
        {isAdmin && <CampaignMoreDataCard campaignMoreData={CTWAData} />}
        <CampaignInfoCard
          isLoading={campaignDetails.isLoading}
          mediafile={campaignDetails.mediafile}
          campaignData={campaignDetails.data}
        />
      </ScrollView>

      {campaignPublish && (
        <View
          style={[
            globalStyles.posAbsolute,
            globalStyles.posBottom12,
            globalStyles.posLeft16,
            globalStyles.posRight16,
          ]}
        >
          <GradientButton
            onPress={isLockedCustomer ? showLockedCustomerMsg : onSendCampaign}
            text={Strings.PUBLISH_CAMPAIGN}
            gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
            disabled={false}
            isLoading={allSendCampaignApiLoading}
          />
        </View>
      )}
    </>
  );
};
