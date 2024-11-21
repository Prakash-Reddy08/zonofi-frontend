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
  SVGS,
  ExpandedCampaignDescription,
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
  const [loader, setLoader] = useState(true);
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
      setMediafile(source ? { path: String(source), type: 'image/jpg' } : null);

      setCampaignData({
        campaignName,
        description,
        publishedDate,
        createdDate,
        customerCount,
        productCount,
      });
      setLoader(false);
    }
    if (campaignByIdResponse.isError) {
      dispatch(
        showToast({
          message: Strings.SOMETHING_WENT_WRONG,
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
      setLoader(false);
    }
  }, [campaignByIdResponse]);

  const isLoading = loader || campaignByIdResponse.isLoading;

  const shimmerData = [
    {
      key: 0,
      width: ACTUAL_WIDTH * 0.2,
      height: ACTUAL_HEIGHT * 0.02,
    },
    {
      key: 1,
      width: ACTUAL_WIDTH * 0.8,
      height: ACTUAL_HEIGHT * 0.04,
    },
    {
      key: 2,
      width: ACTUAL_WIDTH * 0.8,
      height: ACTUAL_HEIGHT * 0.07,
    },
    {
      key: 3,
      width: ACTUAL_WIDTH * 0.35,
      height: ACTUAL_HEIGHT * 0.022,
    },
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
          globalStyles.pT16,
          globalStyles.pB12,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.PUBLISHED_CAMPAIGN}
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
            <View>
              <DocumentView
                item={mediafile}
                needViewComponent={false}
                imageWidth={ACTUAL_WIDTH * 0.858}
                imageHeight={ACTUAL_HEIGHT * 0.192}
                resizeMode="cover"
                needCross={false}
              />
            </View>
          ) : isLoading ? (
            <ShimmerView
              height={ACTUAL_HEIGHT * 0.192}
              width={ACTUAL_WIDTH * 0.858}
              visible={false}
              shimmerStyle={[globalStyles.mR6, globalStyles.borderRd12]}
            />
          ) : (
            <View
              style={[
                globalStyles.pH12,
                globalStyles.borderRd12,
                globalStyles.borderWidth1plus,
                globalStyles.alCentJcCenter,
                globalStyles.pV44,
                {
                  borderColor: colors['lightTheme'].ashGray,
                  backgroundColor: colors['lightTheme'].lightGray,
                },
              ]}
            >
              <SVGS.Photos width={80} height={80} />
            </View>
          )}

          <View style={[globalStyles.pH8, globalStyles.mT12]}>
            {isLoading ? (
              <>
                {shimmerData.map((item, index) => {
                  return (
                    <View key={index}>
                      <ShimmerView
                        key={item?.key}
                        height={item?.height}
                        width={item?.width}
                        visible={false}
                        shimmerStyle={[
                          globalStyles.mV4,
                          globalStyles.borderRd12,
                        ]}
                      />
                    </View>
                  );
                })}
              </>
            ) : (
              <>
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
                      ? Strings.NOT_PUBLISHED
                      : Strings.PUBLISHED}
                  </Text>
                </View>

                <Text
                  style={[
                    globalStyles.ttHovesDemiBold20,
                    globalStyles.mV4,
                    { color: colors['lightTheme'].black, lineHeight: 20 },
                  ]}
                >
                  {campaignData?.campaignName}
                </Text>

                <ExpandedCampaignDescription
                  description={String(campaignData?.description)}
                  textStyle={{
                    ...globalStyles.ttHovesRegular14,
                    color: colors['lightTheme'].textSecondary,
                    lineHeight: 20,
                  }}
                  readTextStyle={{
                    ...globalStyles.ttHovesMedium14,
                    color: colors['lightTheme'].brandiesBlue,
                  }}
                />

                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    globalStyles.mT4,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {`${
                    !isUndefined(campaignData?.customerCount)
                      ? campaignData?.customerCount > 9
                        ? campaignData?.customerCount
                        : `0${campaignData?.customerCount}`
                      : '00'
                  } ${Strings.CUSTOMERS} ${Strings.DOT_SEPERATOR_M} ${
                    !isUndefined(campaignData?.productCount)
                      ? campaignData.productCount > 9
                        ? campaignData.productCount
                        : `0${campaignData.productCount}`
                      : '00'
                  } ${Strings.PRODUCTS}`}
                </Text>
              </>
            )}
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
          text={Strings.PUBLISH_CAMPAIGN}
          gradientColor={Object.values(colors.lightTheme.secondaryGradient)}
          disabled={false}
          isLoading={false}
        />
      </View>
    </View>
  );
};
