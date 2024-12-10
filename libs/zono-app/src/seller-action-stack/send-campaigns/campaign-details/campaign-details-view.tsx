import { ScrollView, View } from 'react-native';
import { Strings } from '../../../constants';
import { useCreateCampaign } from '../../../hooks';
import { colors, globalStyles } from '../../../styles';
import { GradientButton, Text } from '../../../common';
import { CampaignInfoCard } from './campiagn-info-card';
import { CampaignFunnelCard } from './campaign-funnel-card';
import {
  CampaignDetailsDataState,
  CampaignFunnelDataState,
  UploadFile,
} from '../../../types';
import { ReturnOnInvestmentsDetails } from '@zonofi/seller-rtk-store';
import { CampaignReturnOnInvest } from './campaign-return-investment-card';

interface CampaignDetailsViewProps {
  campaignId: string;
  campaignPublish: boolean;
  campaignDetails: {
    isLoading: boolean;
    data: CampaignDetailsDataState | null;
    funnelData: CampaignFunnelDataState | null;
    ROIData: ReturnOnInvestmentsDetails;
    mediafile: UploadFile | null;
  };
}

export const CampaignDetailsView: React.FC<CampaignDetailsViewProps> = ({
  campaignId,
  campaignPublish,
  campaignDetails,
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
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mT16,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.PUBLISHED_CAMPAIGN}
        </Text>
        <CampaignInfoCard
          isLoading={campaignDetails.isLoading}
          mediafile={campaignDetails.mediafile}
          campaignData={campaignDetails.data}
        />

        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            globalStyles.mT24,
            globalStyles.mB12,
            { color: colors['lightTheme'].secondaryBlack },
          ]}
        >
          {Strings.METRICS}
        </Text>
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
