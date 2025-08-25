import { ScrollView, View } from 'react-native';
import {
  CTWADetailData,
  CampaignDetailsDataState,
  CampaignFunnelDataState,
  UploadFile,
} from '../../types';
import moment from 'moment';
import { upperCase } from 'lodash';
import { colors, globalStyles } from '../../styles';
import { CampaignInfoCard } from './campiagn-info-card';
import { ACTUAL_WIDTH } from '../../constants';
import { CampaignFunnelCard } from './campaign-funnel-card';
import { CampaignMoreDataCard } from './campaign-more-data-card';
import { AddItemsView, GradientButton, Text } from '../../common';
import {
  ReturnOnInvestmentsDetails,
  TrackEventType,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../../locales';
import { isIos } from '@zonofi/common';

interface CampaignDetailsViewProps {
  campaignPublishAllowed: boolean;
  campaignDetails: {
    isLoading: boolean;
    data: CampaignDetailsDataState | null;
    funnelData: CampaignFunnelDataState | null;
    ROIData: ReturnOnInvestmentsDetails;
    mediafile: UploadFile | null;
    ctwaData: CTWADetailData | null;
  };
  isAdmin: boolean;
  onCampaignPublishPress: () => void;
  showLoader?: boolean;
}

export const CampaignDetailsView: React.FC<CampaignDetailsViewProps> = ({
  campaignPublishAllowed,
  campaignDetails,
  isAdmin,
  onCampaignPublishPress,
  showLoader = false,
}) => {
  const { campaignAdID, postId, startDate, endDate } =
    campaignDetails.ctwaData || {};

  const CTWAData = [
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

  const schedulePeriod = [
    {
      id: 0,
      title: Strings.START_PERIOD,
      value: startDate
        ? `${moment(startDate, 'DD-MM-YYYY HH:mm:ss').format(
            'DD MMM YYYY, hh:mm A',
          )}`
        : Strings.NOT_SCHEDULED,
    },
    {
      id: 1,
      title: Strings.END_PERIOD,
      value: endDate
        ? `${moment(endDate, 'DD-MM-YYYY HH:mm:ss').format(
            'DD MMM YYYY, hh:mm A',
          )}`
        : Strings.NOT_SCHEDULED,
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
                  (item) => item.number,
                ) || [0]),
              )}
              isLoading={campaignDetails.isLoading}
            />
            {/* <CampaignReturnOnInvest
              ROIData={campaignDetails.ROIData}
              isLoading={campaignDetails.isLoading}
            /> */}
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
          {Strings.PUBLISHED_CAMPAIGN_DESIGNS}
        </Text>
        <CampaignInfoCard
          isLoading={campaignDetails.isLoading}
          mediafile={campaignDetails.mediafile}
          campaignData={campaignDetails.data}
        />

        {campaignAdID && postId && (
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
          </>
        )}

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
            ...globalStyles.shadowEffect,
          }}
          title={
            campaignDetails.data?.type === upperCase(Strings.ORDER)
              ? Strings.BOOK_ORDERS
              : Strings.BOOK_ENQUIRIES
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
        {startDate && endDate && (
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
              {Strings.SCHEDULE_PERIOD}
            </Text>
            <CampaignMoreDataCard
              campaignMoreData={schedulePeriod}
              isLoading={campaignDetails.isLoading}
              isRowFormat={false}
            />
          </>
        )}
      </ScrollView>
      {campaignPublishAllowed && (
        <View
          style={[
            globalStyles.posAbsolute,
            isIos() ? globalStyles.posBottom0 : globalStyles.posBottom12,
            globalStyles.posLeft16,
            globalStyles.posRight16,
          ]}
        >
          <GradientButton
            onPress={onCampaignPublishPress}
            text={
              campaignDetails.data?.publishedDate
                ? Strings.REPUBLISH_CAMPAIGN
                : Strings.PUBLISH_CAMPAIGN
            }
            gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
            disabled={false}
            isLoading={showLoader}
            eventType={
              campaignDetails.data?.publishedDate
                ? TrackEventType.CAMPAIGN_REPUBLISH
                : TrackEventType.CAMPAIGN_PUBLISH
            }
          />
        </View>
      )}
    </>
  );
};
