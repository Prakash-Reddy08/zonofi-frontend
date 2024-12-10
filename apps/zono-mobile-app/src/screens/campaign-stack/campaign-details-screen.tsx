import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { ScrollView, View } from 'react-native';
import {
  Text,
  SVGS,
  colors,
  Strings,
  TopHeader,
  UploadFile,
  globalStyles,
  ACTUAL_WIDTH,
  ZONOAPPROUTES,
  GradientButton,
  CampaignInfoCard,
  CampaignMenuModal,
  useCreateCampaign,
  CampaignFunnelCard,
  useGetIsUserPermitted,
  CampaignReturnOnInvest,
  CampaignFunnelDataState,
  CampaignStackNavProps,
} from '@zonofi/zono-app';
import {
  dispatch,
  showToast,
  ErrorVariants,
  useAppSelector,
  getWorkspaceId,
  ReturnOnInvestmentsDetails,
  getSelectedPrincipalAccount,
  useLazyGetCampaignDetailsQuery,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { camelCase, startCase } from 'lodash';

interface CampaignDataState {
  campaignName: string;
  description: string;
  publishedDate: string;
  createdDate: string;
  customerCount: number;
  productCount: number;
}

export const CampaignDetailsScreen: React.FC<
  CampaignStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  const { id: campaignId, isUserPermitted = true } = route?.params ?? {};
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [campaignData, setCampaignData] = useState<CampaignDataState | null>(
    null
  );
  const [campaignFunnelData, setCampaignFunnelData] =
    useState<CampaignFunnelDataState | null>(null);
  const [ROIData, setROIData] = useState<ReturnOnInvestmentsDetails>({
    campaignBudget: 0,
    totalReturn: 0,
  });
  const [mediafile, setMediafile] = useState<UploadFile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [menuOptionsOpen, setMenuOptionsOpen] = useState(false);

  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();
  const campaignPublish =
    isUserPermitted && useGetIsUserPermitted(['campaign_publish']);
  const campaignWrite =
    isUserPermitted && useGetIsUserPermitted(['campaign_write']);

  const {
    channel,
    onSendCampaign,
    showLockedCustomerMsg,
    allSendCampaignApiLoading,
  } = useCreateCampaign({
    campaignId: String(campaignId),
  });

  const { isLockedCustomer } = channel || {};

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
        returnOnInvestments,
      } = campaignByIdResponse.data?.data;

      setMediafile(source ? { path: String(source), type: 'image/jpg' } : null);
      setCampaignData({
        campaignName,
        description,
        publishedDate,
        createdDate,
        customerCount,
        productCount,
      });

      const funnelMetrics = campaignFunnel
        ? [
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
          ]
        : [];

      setCampaignFunnelData({ customerCount, funnelMetrics });
      setROIData(returnOnInvestments);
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
  }, [campaignFunnelData]);

  const onMenuOptionClick = useCallback(() => {
    setMenuOptionsOpen((prev) => !prev);
  }, []);

  const MenuOptionsData = useMemo(
    () => [
      {
        text: Strings.EDIT,
        icon: <SVGS.EditBlack />,
        onPress: () => {
          setMenuOptionsOpen(false);
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
            screen: ZONOAPPROUTES.CREATE_NEW_CAMPAIGN__SCREEN,
            params: {
              id: campaignId,
            },
          });
        },
      },
    ],
    [campaignId, navigation]
  );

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
        subHeaderText={
          isLoading
            ? '...'
            : moment(campaignData?.createdDate).format('MMMM D, YYYY h:mm A')
        }
        subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
        onMenuOptionClick={campaignWrite && onMenuOptionClick}
      />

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

        <CampaignFunnelCard
          campaignFunnelData={
            campaignFunnelData || { customerCount: 0, funnelMetrics: [] }
          }
          maxNumber={maxNumber}
          isLoading={isLoading}
        />
        <CampaignReturnOnInvest ROIData={ROIData} isLoading={isLoading} />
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

      <CampaignMenuModal
        menuOptionsOpen={menuOptionsOpen}
        onRequestClose={() => setMenuOptionsOpen(false)}
        menuOptionsData={MenuOptionsData}
      />
    </View>
  );
};
