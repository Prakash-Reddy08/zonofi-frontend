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
  ACTUAL_HEIGHT,
  CampaignInfoCard,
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

export const CampaignDetailsScreen: React.FC<
  SellerActionStackNavProps<'CampaignDetailsScreen'>
> = ({ navigation, route }) => {
  const campaignId = route?.params?.id ?? '';
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [campaignData, setCampaignData] = useState<CampaignDataState | null>(
    null
  );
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

  const shimmerData = [
    { width: ACTUAL_WIDTH * 0.8, height: ACTUAL_HEIGHT * 0.04 },
    { width: ACTUAL_WIDTH * 0.8, height: ACTUAL_HEIGHT * 0.07 },
    { width: ACTUAL_WIDTH * 0.35, height: ACTUAL_HEIGHT * 0.022 },
  ];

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

      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.pH16,
          globalStyles.mT16,
          globalStyles.mB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.PUBLISHED_CAMPAIGN}
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[globalStyles.flex1, globalStyles.pH16]}
      >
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
