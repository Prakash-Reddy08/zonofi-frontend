import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  GradientButton,
  UploadFile,
  CampaignInfoCard,
  SVGS,
  ACTUAL_HEIGHT,
} from '@zonofi/zono-app';
import {
  ErrorVariants,
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyGetCampaignDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { camelCase, startCase } from 'lodash';
import { SellerActionStackNavProps } from '../../../navigation';

interface CampaignDataState {
  campaignName: string;
  description: string;
  publishedDate: string;
  createdDate: string;
  customerCount: number;
  productCount: number;
}

interface CampaignFunnelDataState {
  customerCount: number;
  funnelMetrics: Array<{
    name: string;
    number: number;
    icon: JSX.Element;
    islast?: boolean;
  }>;
}

export const CampaignDetailsScreen: React.FC<
  SellerActionStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  const campaignId = route?.params?.id ?? '';
  const workspaceId: string = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [campaignData, setCampaignData] = useState<CampaignDataState | null>(
    null
  );
  const [campaignFunnelData, setCampaignFunnelData] =
    useState<CampaignFunnelDataState | null>(null);

  const [mediafile, setMediafile] = useState<UploadFile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();

  useEffect(() => {
    if (campaignId) {
      fetchCampaignById({
        workspaceId,
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        campaignId,
      });
    }
  }, [campaignId]);

  useEffect(() => {
    if (campaignByIdResponse.isSuccess && campaignByIdResponse.data?.data) {
      const {
        campaignName,
        description,
        source,
        publishedDate,
        createdDate,
        customerCount,
        productCount,
        campaignFunnel,
      } = campaignByIdResponse.data?.data;

      const funnelMetrics = [
        {
          name: 'Sent',
          number: campaignFunnel.MESSAGE_SENT.number,
          icon: <SVGS.SmallTick />,
        },
        {
          name: 'Impression',
          number: campaignFunnel.MESSAGE_SEEN.number,
          icon: <SVGS.Impression />,
        },
        {
          name: 'Engaged',
          number: campaignFunnel.engagedCount.number,
          icon: <SVGS.Engaged />,
        },
        {
          name: 'Order',
          number: campaignFunnel.orderedCount.number,
          icon: <SVGS.Ordered />,
          islast: true,
        },
      ];

      setMediafile(source ? { path: String(source), type: 'image/jpg' } : null);
      setCampaignData({
        campaignName,
        description,
        publishedDate,
        createdDate,
        customerCount,
        productCount,
      });
      setCampaignFunnelData({
        customerCount,
        funnelMetrics,
      });
      setIsLoading(false);
    } else if (campaignByIdResponse.isError) {
      dispatch(
        showToast({
          message: Strings.SOMETHING_WENT_WRONG,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
      setIsLoading(false);
    }
  }, [campaignByIdResponse, dispatch]);

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={startCase(camelCase(Strings.CAMPAIGN_DETAILS))}
        onGoBack={handleGoBack}
        subHeaderText={moment(campaignData?.createdDate).format(
          'MMMM D, YYYY h:mm A'
        )}
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        truncateText={false}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          { flexGrow: 1 },
          globalStyles.pH16,
          globalStyles.pB100,
        ]}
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
          isLoading={isLoading}
          mediafile={mediafile}
          campaignData={campaignData}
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
          {'METRICS'}
        </Text>

        <View
          style={[
            globalStyles.pV20,
            globalStyles.pH16,
            globalStyles.borderRd12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].black },
            ]}
          >
            {'Campaign Funnel'}
          </Text>

          <View style={[globalStyles.mV16]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold24,
                { color: colors['lightTheme'].black },
              ]}
            >
              {`${
                (campaignFunnelData?.customerCount ?? 0) > 9
                  ? campaignFunnelData?.customerCount
                  : `0${campaignFunnelData?.customerCount ?? 0}`
              }`}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].dimGray },
              ]}
            >
              {'Targeted Customers'}
            </Text>
          </View>
          {campaignFunnelData?.funnelMetrics.map((item, index) => {
            return (
              <View
                key={index}
                style={[
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  !item?.islast && globalStyles.mB6,
                ]}
              >
                <View
                  style={[
                    globalStyles.flexRowAlCenter,
                    { width: ACTUAL_WIDTH * 0.165 },
                  ]}
                >
                  {item?.icon}
                  <Text
                    style={[
                      globalStyles.ttHovesRegular10,
                      globalStyles.mL4,
                      { color: colors['lightTheme'].dimGray },
                    ]}
                  >
                    {item?.name}
                  </Text>
                </View>

                <View
                  style={{
                    width: ACTUAL_WIDTH * 0.52,
                    height: ACTUAL_HEIGHT * 0.0135,
                    backgroundColor: '#8C3CFF',
                  }}
                />
                <Text
                  style={[
                    globalStyles.ttHovesRegular10,
                    { color: colors['lightTheme'].dimGray },
                  ]}
                >{`${item?.number} Cust`}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View
        style={[
          globalStyles.posAbsolute,
          globalStyles.posBottom12,
          globalStyles.posLeft16,
          globalStyles.posRight16,
        ]}
      >
        <GradientButton
          onPress={() => {}}
          text={Strings.PUBLISH_CAMPAIGN}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={false}
        />
      </View>
    </View>
  );
};
