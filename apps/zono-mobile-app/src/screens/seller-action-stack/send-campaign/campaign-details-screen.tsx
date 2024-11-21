import React, { useEffect, useMemo, useState } from 'react';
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
import { camelCase, isUndefined, startCase } from 'lodash';
import { SellerActionStackNavProps } from '../../../navigation';

interface CampaignDataState {
  campaignName: string;
  description: string;
  publishedDate: string;
  createdDate: string;
  customerCount: number;
  productCount: number;
}

interface FunnelMetrics {
  name: string;
  number: number;
  icon: JSX.Element;
  islast?: boolean;
}

interface CampaignFunnelDataState {
  customerCount: number;
  funnelMetrics: FunnelMetrics[];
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

      let funnelMetrics: FunnelMetrics[] = [];
      if (!isUndefined(campaignFunnel)) {
        funnelMetrics = [
          {
            name: Strings.SENT,
            number: campaignFunnel.MESSAGE_SENT?.number ?? 0,
            icon: <SVGS.SmallTick />,
          },
          {
            name: Strings.IMPRESSION,
            number: campaignFunnel.MESSAGE_SEEN?.number ?? 0,
            icon: <SVGS.Impression />,
          },
          {
            name: Strings.ENGAGED,
            number: campaignFunnel.engagedCount?.number ?? 0,
            icon: <SVGS.Engaged />,
          },
          {
            name: Strings.ORDER,
            number: campaignFunnel.orderedCount?.number ?? 0,
            icon: <SVGS.Ordered />,
            islast: true,
          },
        ];
      }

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

  const maxNumber = useMemo(() => {
    return Math.max(
      ...(campaignFunnelData?.funnelMetrics.map((item) => item.number) || [0])
    );
  }, [campaignFunnelData?.funnelMetrics]);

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
          {Strings.METRICS}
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
            {Strings.CAMPAIGN_FUNNEL}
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
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].dimGray },
              ]}
            >
              {Strings.TARGETED_CUSTOMERS}
            </Text>
          </View>
          {campaignFunnelData?.funnelMetrics.map((item, index) => {
            let itemWidth = ACTUAL_WIDTH * 0.5;
            let itemBackgroundColor = colors['lightTheme'].lightPurple;

            if (item.number < maxNumber && item.number >= maxNumber * 0.75) {
              itemWidth = ACTUAL_WIDTH * 0.38;
              itemBackgroundColor = colors['lightTheme'].lavenderPurple;
            } else if (item.number < maxNumber * 0.75) {
              itemWidth = ACTUAL_WIDTH * 0.28;
              itemBackgroundColor = colors['lightTheme'].paleOrchid;
            } else if (item.number < maxNumber * 0.75) {
              itemWidth = ACTUAL_WIDTH * 0.18;
              itemBackgroundColor = colors['lightTheme'].purpleOpacity50;
            }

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
                    { width: ACTUAL_WIDTH * 0.175 },
                  ]}
                >
                  {item?.icon}
                  <Text
                    style={[
                      globalStyles.ttHovesRegular12,
                      globalStyles.mL4,
                      { color: colors['lightTheme'].dimGray },
                    ]}
                  >
                    {item?.name}
                  </Text>
                </View>

                {item?.number > 0 && (
                  <View
                    style={{
                      width: itemWidth,
                      height: ACTUAL_HEIGHT * 0.0135,
                      backgroundColor: itemBackgroundColor,
                    }}
                  />
                )}

                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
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
