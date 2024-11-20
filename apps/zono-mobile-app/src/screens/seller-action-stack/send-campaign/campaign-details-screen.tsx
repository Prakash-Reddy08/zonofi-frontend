import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  GradientButton,
  DocumentView,
  ACTUAL_HEIGHT,
  UploadFile,
} from '@zonofi/zono-app';
import {
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCampaignDetailsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { camelCase, isEmpty, isNull, isUndefined, startCase } from 'lodash';
import { SellerActionStackNavProps } from '../../../navigation';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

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
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const campaignId = route?.params?.id ?? '';
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [campaignData, setCampaignData] = useState<CampaignDataState>();
  const [mediafile, setMediafile] = useState<UploadFile | null>(null);

  const [fetchCampaignById, campaignByIdResponse] =
    useLazyGetCampaignDetailsQuery();

  const handleGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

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
      if (!isEmpty(source)) {
        setMediafile({
          path: String(source),
          type: 'image/jpg',
        });
      }
      setCampaignData({
        campaignName,
        description,
        publishedDate,
        createdDate,
        customerCount,
        productCount,
      });
    }
  }, [campaignByIdResponse]);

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
          globalStyles.pT16,
          globalStyles.pB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {'PUBLISHED CAMPAIGN'}
      </Text>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[globalStyles.flex1, globalStyles.pH16]}
      >
        <View
          style={[
            globalStyles.p12,
            globalStyles.borderRd12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {!isNull(mediafile) && !isEmpty(mediafile) ? (
            <DocumentView
              item={mediafile}
              needViewComponent={false}
              imageWidth={ACTUAL_WIDTH * 0.858}
              imageHeight={ACTUAL_HEIGHT * 0.192}
              resizeMode="cover"
              needCross={false}
            />
          ) : (
            <ShimmerView
              height={ACTUAL_HEIGHT * 0.192}
              width={ACTUAL_WIDTH * 0.84}
              visible={false}
              shimmerStyle={[globalStyles.mR6, globalStyles.borderRd12]}
            />
          )}

          <View style={[globalStyles.pH8, globalStyles.mT12]}>
            <View
              style={[
                globalStyles.alignSelfFlexStart,
                globalStyles.pH4,
                globalStyles.pV2,
                globalStyles.borderRd4,
                {
                  backgroundColor: isEmpty(campaignData?.publishedDate)
                    ? colors['lightTheme'].lightCream
                    : colors['lightTheme'].honeyDew,
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  {
                    color: isEmpty(campaignData?.publishedDate)
                      ? colors['lightTheme'].goldenYellow
                      : colors['lightTheme'].checkGreen,
                  },
                ]}
              >
                {isEmpty(campaignData?.publishedDate)
                  ? 'Not Published'
                  : 'Published'}
              </Text>
            </View>

            <Text
              style={[
                globalStyles.ttHovesDemiBold20,
                globalStyles.mV4,
                { color: colors['lightTheme'].black },
              ]}
            >
              {campaignData?.campaignName}
            </Text>

            <Text
              style={[
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {campaignData?.description}
            </Text>

            <Text
              style={[
                globalStyles.ttHovesRegular14,
                globalStyles.mT4,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {`${campaignData?.customerCount ?? 0} ${Strings.CUSTOMERS} ${
                Strings.DOT_SEPERATOR_M
              } ${
                !isUndefined(campaignData?.productCount)
                  ? campaignData.productCount > 9
                    ? campaignData.productCount
                    : `0${campaignData.productCount}`
                  : '00'
              } ${Strings.PRODUCTS}`}
            </Text>
          </View>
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
          text={'Publish Campaign'}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={false}
        />
      </View>
    </View>
  );
};
