import { ScrollView, View } from 'react-native';
import {
  CTWADetailData,
  CampaignDetailsDataState,
  CampaignFunnelDataState,
  UploadFile,
} from '../../../types';
import moment from 'moment';
import { upperCase } from 'lodash';
import { getMetricValue } from '../../../helpers';
import { useCreateCampaign } from '../../../hooks';
import { colors, globalStyles } from '../../../styles';
import { CampaignInfoCard } from './campiagn-info-card';
import { ACTUAL_WIDTH, Strings } from '../../../constants';
import { CampaignFunnelCard } from './campaign-funnel-card';
import { CampaignMoreDataCard } from './campaign-more-data-card';
import { AddItemsView, GradientButton, Text } from '../../../common';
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
  const CTWAData = isAdmin
    ? [
        {
          id: 0,
          title: Strings.TARGET_CUSTOMERS,
          value: getMetricValue(Number(customersCount)),
        },
        {
          id: 1,
          title: Strings.PRODUCTS,
          value: getMetricValue(Number(productsCount)),
        },
        {
          id: 2,
          title: Strings.CAMPAIGN_AD_ID,
          value: campaignAdID ?? 'N.A.',
        },
        {
          id: 3,
          title: Strings.POST_ID,
          value: postId ?? 'N.A.',
        },
        {
          id: 4,
          title: Strings.SCHEDULE,
          value:
            startDate && endDate
              ? `${moment(startDate).format('DD MMM YYYY')} to ${moment(
                  endDate
                ).format('DD MMM YYYY')}`
              : Strings.NOT_SCHEDULED,
        },
      ]
    : [
        {
          id: 0,
          title: Strings.CAMPAIGN_AD_ID,
          value: campaignAdID ?? 'N.A.',
        },
        {
          id: 1,
          title: Strings.POST_ID,
          value: postId ?? 'N.A.',
        },
      ];

  const schedulePeriod = !isAdmin
    ? [
        {
          id: 0,
          title: Strings.START_PERIOD,
          value: startDate
            ? `${moment(startDate).format('DD MMM YYYY')}}`
            : Strings.NOT_SCHEDULED,
        },
        {
          id: 1,
          title: Strings.END_PERIOD,
          value: endDate
            ? `${moment(endDate).format('DD MMM YYYY')}`
            : Strings.NOT_SCHEDULED,
        },
      ]
    : [];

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
        {isAdmin && (
          <CampaignMoreDataCard
            campaignMoreData={CTWAData}
            isLoading={campaignDetails.isLoading}
          />
        )}
        <CampaignInfoCard
          isLoading={campaignDetails.isLoading}
          mediafile={campaignDetails.mediafile}
          campaignData={campaignDetails.data}
        />
        {!isAdmin && (
          <>
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mT24,
                globalStyles.mB12,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {Strings.CTWA}
            </Text>
            <CampaignMoreDataCard
              campaignMoreData={CTWAData}
              rowContainerStyle={globalStyles.mB8}
              isLoading={campaignDetails.isLoading}
            />

            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mV12,
                { color: colors['lightTheme'].secondaryBlack },
              ]}
            >
              {Strings.CAMPAIGN_TYPE}
            </Text>

            <AddItemsView
              containerStyle={{
                ...globalStyles.flexRowAlCenterJcSpaceBetn,
                ...globalStyles.borderRd12,
                elevation: 2,
              }}
              title={
                campaignDetails.data?.type === upperCase(Strings.ORDER)
                  ? Strings.BOOK_ORDERS
                  : Strings.BOOK_ENQUIRES
              }
              subHeading={Strings.DISPLAY_PRODUCTS_PRICE}
              titleStyle={{ color: colors['lightTheme'].secondaryBlack }}
              subHeadingStyle={{
                ...globalStyles.mT2,
                maxWidth: ACTUAL_WIDTH * 0.9,
              }}
              isDisable
              needLeftIcon={false}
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
              {Strings.SCHEDULE_PERIOD}
            </Text>
            <CampaignMoreDataCard
              campaignMoreData={schedulePeriod}
              isLoading={campaignDetails.isLoading}
              isRowFormat={false}
            />
          </>
        )}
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
              onPress={
                isLockedCustomer ? showLockedCustomerMsg : onSendCampaign
              }
              text={Strings.PUBLISH_CAMPAIGN}
              gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
              disabled={false}
              isLoading={allSendCampaignApiLoading}
            />
          </View>
        )}
      </ScrollView>
    </>
  );
};
